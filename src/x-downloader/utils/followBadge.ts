import { getFollowState, subscribeFollowState } from "./followState";
import { TWEET_SELECTOR } from "./selectors";
import {
  findTweetAuthor,
  getLikeClick,
  getTweetIdentity,
  getTweetLikeState,
  isCurrentTweet,
} from "./tweetDom";
import { SETTINGS_CHANGE_EVENT, i18n } from "../../shared";
import { settingsHook } from "../hooks/useDownloaderSettings";

const BADGE_CLASS = "x-downloader-follow-badge";
const STYLE_ID = "x-downloader-follow-badge-style";
const RESERVED_ROUTE_NAMES = new Set(["home", "i", "explore", "notifications", "messages"]);
const badgesByUser = new Map<string, Set<HTMLElement>>();
const tweetBadges = new WeakMap<HTMLElement, HTMLElement>();
const alertTimers = new WeakMap<HTMLElement, number[]>();

let unsubscribeFollowState: (() => void) | undefined;
let initialized = false;

const normalizeScreenName = (screenName: string): string => screenName.toLowerCase();

const shouldShowFollowBadge = (): boolean => settingsHook.signal.value.showFollowBadge !== false;

const getScreenNameFromUserNameElement = (userNameElement: HTMLElement): string | undefined => {
  const links = Array.from(userNameElement.querySelectorAll<HTMLAnchorElement>('a[href^="/"]'));
  for (const link of links) {
    const screenName = link.getAttribute("href")?.match(/^\/([^/?#]+)/)?.[1];
    if (screenName && !RESERVED_ROUTE_NAMES.has(normalizeScreenName(screenName))) {
      return screenName;
    }
  }
  return undefined;
};

const ensureFollowBadgeStyle = (): void => {
  if (document.getElementById(STYLE_ID)) {
    return;
  }

  const styleElement = document.createElement("style");
  styleElement.id = STYLE_ID;
  styleElement.textContent = `
    .${BADGE_CLASS} {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      height: 16px;
      margin-left: 6px;
      padding: 0 6px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 700;
      line-height: 16px;
      white-space: nowrap;
      pointer-events: none;
      user-select: none;
      transition:
        background-color 0.2s ease,
        border-color 0.2s ease,
        color 0.2s ease,
        box-shadow 0.2s ease;
    }

    .${BADGE_CLASS}[hidden] {
      display: none !important;
    }

    .${BADGE_CLASS}[data-follow-state="following"] {
      color: rgb(0, 186, 124);
      background-color: rgba(0, 186, 124, 0.16);
      border: 1px solid rgba(0, 186, 124, 0.45);
    }

    .${BADGE_CLASS}[data-follow-state="not-following"] {
      color: rgb(113, 118, 123);
      background-color: rgba(113, 118, 123, 0.14);
      border: 1px solid rgba(113, 118, 123, 0.35);
    }

    .${BADGE_CLASS}[data-follow-state="not-following"][data-like-alert="true"] {
      color: rgb(255, 212, 128);
      background-color: rgba(255, 149, 0, 0.22);
      border-color: rgba(255, 149, 0, 0.75);
      box-shadow: 0 0 0 2px rgba(255, 149, 0, 0.16);
      animation: x-downloader-follow-badge-pulse 1.1s ease-out 1;
    }

    @keyframes x-downloader-follow-badge-pulse {
      0% {
        box-shadow: 0 0 0 0 rgba(255, 149, 0, 0.42);
      }
      100% {
        box-shadow: 0 0 0 6px rgba(255, 149, 0, 0);
      }
    }
  `;
  document.head.appendChild(styleElement);
};

const registerBadge = (screenName: string, badge: HTMLElement): void => {
  const normalizedScreenName = normalizeScreenName(screenName);
  let badges = badgesByUser.get(normalizedScreenName);

  if (!badges) {
    badges = new Set();
    badgesByUser.set(normalizedScreenName, badges);
  }

  badges.add(badge);
};

const unregisterBadge = (screenName: string | undefined, badge: HTMLElement): void => {
  if (!screenName) {
    return;
  }

  const badges = badgesByUser.get(screenName);
  badges?.delete(badge);

  if (badges?.size === 0) {
    badgesByUser.delete(screenName);
  }
};

const updateBadge = (badge: HTMLElement, screenName: string): void => {
  const following = getFollowState(screenName);

  if (typeof following !== "boolean") {
    badge.hidden = true;
    badge.textContent = "";
    badge.removeAttribute("aria-label");
    badge.removeAttribute("title");
    delete badge.dataset.followState;
    return;
  }

  const label = following ? i18n.t("badge.following") : i18n.t("badge.notFollowing");

  badge.hidden = false;
  badge.dataset.followState = following ? "following" : "not-following";
  if (following) {
    delete badge.dataset.likeAlert;
  }
  badge.textContent = label;
  badge.title = `@${screenName}: ${label}`;
  badge.setAttribute("aria-label", badge.title);
};

export const setTweetFollowBadgeLikeAlert = (
  tweetElement: HTMLElement,
  tweetId: string,
  liked: boolean,
): void => {
  const badge = tweetBadges.get(tweetElement);
  if (!badge || badge.dataset.tweetId !== tweetId || !isCurrentTweet(tweetElement, tweetId)) return;
  if (liked) badge.dataset.likeAlert = "true";
  else delete badge.dataset.likeAlert;
};

const clearAlertTimers = (tweet: HTMLElement): void => {
  alertTimers.get(tweet)?.forEach((timer) => window.clearTimeout(timer));
  alertTimers.delete(tweet);
};

const updateBadgesForUser = (screenName: string): void => {
  const normalizedScreenName = normalizeScreenName(screenName);
  const badges = badgesByUser.get(normalizedScreenName);

  if (!badges) {
    return;
  }

  badges.forEach((badge) => {
    if (!badge.isConnected) {
      badges.delete(badge);
      return;
    }

    updateBadge(badge, screenName);
  });

  if (badges.size === 0) {
    badgesByUser.delete(normalizedScreenName);
  }
};

const refreshAllBadgeLabels = (): void => {
  badgesByUser.forEach((_, screenName) => updateBadgesForUser(screenName));
};

export const removeTweetFollowBadge = (tweet: HTMLElement): void => {
  clearAlertTimers(tweet);
  const badge = tweetBadges.get(tweet);
  if (!badge) return;
  unregisterBadge(badge.dataset.screenName, badge);
  badge.remove();
  tweetBadges.delete(tweet);
};

const handleDocumentClick = (event: MouseEvent): void => {
  const click = getLikeClick(event.target);
  if (!click || !tweetBadges.has(click.container)) return;
  const { container, state } = click;
  const { tweetId } = getTweetIdentity(container);
  if (!tweetId) return;

  clearAlertTimers(container);
  // 按钮可能在异步渲染后才反映点击结果，只在同一条推文上确认状态变化。
  const timers = [100, 500, 1200].map((delay) =>
    window.setTimeout(() => {
      if (!isCurrentTweet(container, tweetId)) return;
      const current = getTweetLikeState(container).state;
      if (current !== "unknown" && current !== state) {
        setTweetFollowBadgeLikeAlert(container, tweetId, current === "liked");
        clearAlertTimers(container);
      }
    }, delay),
  );
  alertTimers.set(container, timers);
};

export const initializeFollowBadgeSystem = (): void => {
  if (initialized) {
    return;
  }
  initialized = true;

  ensureFollowBadgeStyle();

  if (!unsubscribeFollowState) {
    unsubscribeFollowState = subscribeFollowState((screenName) => {
      updateBadgesForUser(screenName);
    });
  }

  i18n.subscribe(refreshAllBadgeLabels);
  document.addEventListener("click", handleDocumentClick, true);

  window.addEventListener(SETTINGS_CHANGE_EVENT, () => {
    document.querySelectorAll<HTMLElement>(TWEET_SELECTOR).forEach(setupFollowBadgeForTweet);
  });
};

export const setupFollowBadgeForTweet = (tweet: HTMLElement): void => {
  const author = shouldShowFollowBadge() && findTweetAuthor(tweet);
  const screenName = author && getScreenNameFromUserNameElement(author);
  if (!author || !screenName) {
    removeTweetFollowBadge(tweet);
    return;
  }

  const normalized = normalizeScreenName(screenName);
  const { tweetId } = getTweetIdentity(tweet);
  const current = tweetBadges.get(tweet);
  if (
    current?.parentElement === author &&
    current.dataset.screenName === normalized &&
    current.dataset.tweetId === tweetId &&
    badgesByUser.get(normalized)?.has(current)
  ) {
    return;
  }

  removeTweetFollowBadge(tweet);
  const badge = document.createElement("span");
  badge.className = BADGE_CLASS;
  badge.dataset.screenName = normalized;
  if (tweetId) badge.dataset.tweetId = tweetId;
  tweetBadges.set(tweet, badge);
  registerBadge(normalized, badge);
  updateBadge(badge, screenName);
  author.appendChild(badge);
};
