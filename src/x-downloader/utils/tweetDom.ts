import {
  COMPOSER_SELECTOR,
  CONTAINER_SELECTOR,
  DETAIL_AUTHOR_SELECTOR,
  DETAIL_TWEET_SELECTOR,
  DIALOG_SELECTOR,
  IMAGE_SELECTOR,
  LIKE_CONTROL_SELECTOR,
  TWEET_SELECTOR,
  USER_NAME_SELECTOR,
  VIDEO_SELECTOR,
} from "./selectors";

export function findTweetContainer(element: Element): HTMLElement | null {
  return element.closest<HTMLElement>(CONTAINER_SELECTOR);
}

function parseStatusLink(href: string | null | undefined) {
  const match = href?.match(
    /^(?:https:\/\/(?:twitter|x)\.com)?\/(\w+|i\/web)\/status\/(\d+)(?:[/?#]|$)/i,
  );
  if (!match) return undefined;
  return { tweetId: match[2], username: match[1] === "i/web" ? undefined : match[1] };
}

function getPermalink(container: HTMLElement) {
  if (!container.matches(DETAIL_TWEET_SELECTOR)) return parseStatusLink(container.dataset.href);

  // 时间链接标记了当前主帖；正文、引用和回复框都可能包含其他 status 链接。
  const links = container.querySelectorAll<HTMLAnchorElement>(
    'a[aria-current="page"][href*="/status/"]',
  );
  for (const link of Array.from(links)) {
    if (
      findTweetContainer(link) !== container ||
      link.closest(`[role="link"], ${COMPOSER_SELECTOR}`)
    )
      continue;
    const status = parseStatusLink(link.getAttribute("href"));
    if (status) return status;
  }
  return undefined;
}

export function isInsideQuoteTweet(
  element: HTMLElement,
  container = findTweetContainer(element),
): boolean {
  const link = element.closest('[role="link"]');
  if (
    link &&
    link !== container &&
    (!container || container.contains(link)) &&
    link.querySelector('time, a[id$="-time"][href*="/status/"]')
  ) {
    return true;
  }

  // 旧版作者栏本身也可能有 id 和 time，这条卡片判断只适用于媒体。
  if (!(element instanceof HTMLImageElement || element instanceof HTMLVideoElement)) return false;
  const card = element.closest('[id^="id"]:not([aria-labelledby])');
  if (
    card &&
    card !== container &&
    (!container || container.contains(card)) &&
    card.querySelector("time")
  )
    return true;

  // 转发的多层 article 仍指向同一条推文，引用媒体的链接则属于另一条推文。
  const mediaLink = element.closest('a[data-engagement-action="media"]');
  const mediaId = parseStatusLink(mediaLink?.getAttribute("href"))?.tweetId;
  if (!mediaId || !container) return false;
  const tweetId = getPermalink(container)?.tweetId;
  return Boolean(tweetId && tweetId !== mediaId);
}

function belongsToTweet(element: HTMLElement, container: HTMLElement): boolean {
  return (
    findTweetContainer(element) === container &&
    !element.closest(COMPOSER_SELECTOR) &&
    !isInsideQuoteTweet(element, container)
  );
}

export function findTweetAuthor(container: HTMLElement): HTMLElement | undefined {
  const author = Array.from(container.querySelectorAll<HTMLElement>(USER_NAME_SELECTOR)).find(
    (candidate) => belongsToTweet(candidate, container),
  );
  if (!author?.matches(DETAIL_AUTHOR_SELECTOR)) return author;

  // 详情页把昵称和账号分成两行，徽标应与 @账号 同行，而不是追加到头像旁。
  const handle = Array.from(author.querySelectorAll<HTMLAnchorElement>('a[href^="/"]')).find(
    (link) => link.textContent?.trim().startsWith("@"),
  );
  return handle?.parentElement ?? undefined;
}

// 只有灯箱主内容使用页面地址，侧栏回复和时间线卡片必须能独立确认身份。
export function getTweetIdentity(container: HTMLElement) {
  if (container.matches(DIALOG_SELECTOR)) {
    return parseStatusLink(window.location.pathname) ?? { tweetId: undefined, username: undefined };
  }

  const permalink = getPermalink(container);
  if (permalink) return permalink;
  if (!container.matches(TWEET_SELECTOR)) return { tweetId: undefined, username: undefined };

  const username = findTweetAuthor(container)
    ?.querySelector('a[href^="/"]')
    ?.getAttribute("href")
    ?.match(/^\/(\w+)(?:[/?#]|$)/)?.[1];
  const links = container.querySelectorAll<HTMLAnchorElement>('a[href*="/status/"]');
  let fallback;
  for (const link of Array.from(links)) {
    const status = parseStatusLink(link.getAttribute("href"));
    if (!status || !belongsToTweet(link, container)) continue;
    if (username && status.username && username.toLowerCase() !== status.username.toLowerCase()) {
      continue;
    }
    const identity = { tweetId: status.tweetId, username: username ?? status.username };
    if (link.querySelector("time") || link.id.endsWith("-time")) return identity;
    fallback ??= identity;
  }
  return fallback ?? { tweetId: undefined, username };
}

export function isCurrentTweet(container: HTMLElement, tweetId: string): boolean {
  return (
    container.isConnected &&
    container.matches(CONTAINER_SELECTOR) &&
    getTweetIdentity(container).tweetId === tweetId
  );
}

function findTweetLikeButtons(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLButtonElement>(LIKE_CONTROL_SELECTOR)).filter(
    (button) => belongsToTweet(button, container),
  );
}

export function findTweetActionGroup(container: HTMLElement): HTMLElement | undefined {
  const group = findTweetLikeButtons(container)[0]?.closest<HTMLElement>('[role="group"]');
  return group && container.contains(group) ? group : undefined;
}

function getLikeButtonState(button: HTMLButtonElement | undefined) {
  if (!button) return "unknown";
  const pressed = button.getAttribute("aria-pressed");
  if (pressed === "true" || button.dataset.testid === "unlike") return "liked";
  if (button.matches(':disabled, [aria-disabled="true"]')) return "unknown";
  if (pressed === "false" || (pressed === null && button.dataset.testid === "like")) {
    return "unliked";
  }
  return "unknown";
}

export function getTweetLikeState(container: HTMLElement) {
  const controls = findTweetLikeButtons(container);
  const button = controls.length === 1 ? controls[0] : undefined;
  return { button, state: getLikeButtonState(button), missing: controls.length === 0 };
}

export function getLikeClick(target: EventTarget | null) {
  if (!(target instanceof Element)) return;
  const button = target.closest<HTMLButtonElement>(LIKE_CONTROL_SELECTOR);
  if (!button || button.matches(':disabled, [aria-disabled="true"]')) return;
  const container = findTweetContainer(button);
  if (!container || !belongsToTweet(button, container)) return;
  const state = getLikeButtonState(button);
  if (state === "unknown") return;
  return { container, state };
}

export function getTweetMedia(container: HTMLElement) {
  const images: HTMLImageElement[] = [];
  const videos: HTMLVideoElement[] = [];
  const media = container.querySelectorAll<HTMLElement>(`${IMAGE_SELECTOR}, ${VIDEO_SELECTOR}`);
  media.forEach((element) => {
    if (!belongsToTweet(element, container)) return;
    if (element instanceof HTMLImageElement) images.push(element);
    if (element instanceof HTMLVideoElement) videos.push(element);
  });
  return { images, videos };
}
