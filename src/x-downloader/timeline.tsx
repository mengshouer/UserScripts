import { render, type VNode } from "preact";
import { ImageDownloadButton } from "./components/ImageDownloadButton";
import { VideoDownloadButton } from "./components/VideoDownloadButton";
import { UniversalDownloadButton } from "./components/UniversalDownloadButton";
import { removeTweetFollowBadge, setupFollowBadgeForTweet } from "./utils/followBadge";
import {
  COMPOSER_SELECTOR,
  CONTAINER_SELECTOR,
  DIALOG_SELECTOR,
  GIF_VIDEO_SELECTOR,
  IMAGE_SELECTOR,
  LIKE_CONTROL_SELECTOR,
  TWEET_SELECTOR,
  USER_NAME_SELECTOR,
  VIDEO_GROUP_SELECTOR,
  VIDEO_SELECTOR,
} from "./utils/selectors";
import {
  findTweetActionGroup,
  findTweetContainer,
  getTweetIdentity,
  getTweetMedia,
  isInsideQuoteTweet,
} from "./utils/tweetDom";
import { findVideoContainer, findVideoPlayerContainer } from "./utils/videoUtils";

const ROOT_SELECTOR = "[data-x-downloader-root]";
const CONTENT_SELECTOR = [
  CONTAINER_SELECTOR,
  IMAGE_SELECTOR,
  VIDEO_SELECTOR,
  LIKE_CONTROL_SELECTOR,
  '[data-engagement-action="like"]',
  USER_NAME_SELECTOR,
  'a[href*="/status/"]',
].join(", ");

// 每个推文、灯箱或独立图片只管理自己的挂载点。以宿主为键，替换媒体时更新组件属性。
const mounts = new WeakMap<HTMLElement, Map<HTMLElement, HTMLElement>>();

function unmount(root: HTMLElement) {
  render(null, root);
  root.remove();
}

type MountButton = (host: HTMLElement, component: VNode, kind: "hover" | "toolbar") => void;

function renderButtons(scope: HTMLElement, mount: MountButton) {
  if (!scope.isConnected) return;
  const container = scope.matches(CONTAINER_SELECTOR) ? scope : null;
  // 部分图库只有独立图片，没有所属推文和操作栏。
  const standalone =
    scope instanceof HTMLImageElement &&
    scope.matches(IMAGE_SELECTOR) &&
    !findTweetContainer(scope) &&
    !scope.closest(COMPOSER_SELECTOR) &&
    !isInsideQuoteTweet(scope);
  const { images, videos } = container
    ? getTweetMedia(container)
    : { images: standalone ? [scope] : [], videos: [] };
  if (!images.length && !videos.length) return;

  const tweetId = container && getTweetIdentity(container).tweetId;
  for (const image of images) {
    const host = image.parentElement?.parentElement;
    if (!host) continue;
    mount(
      host,
      <ImageDownloadButton key={tweetId} targetImage={image} tweetContainer={container} />,
      "hover",
    );
  }
  if (!container) return;

  for (const video of videos) {
    const host =
      findVideoContainer(video) ||
      findVideoPlayerContainer(video) ||
      video.closest<HTMLElement>(VIDEO_GROUP_SELECTOR) ||
      // GIF 的控制层与 video 同级，按钮挂在共同的画面容器上。
      (video.matches(GIF_VIDEO_SELECTOR) ? video.parentElement : null) ||
      video.closest<HTMLElement>(
        'div[data-engagement-action="media"], div[data-slot="xds-context-menu-trigger"]',
      );
    if (!host || host === container || !container.contains(host)) continue;
    mount(
      host,
      <VideoDownloadButton key={tweetId} video={video} tweetContainer={container} />,
      "hover",
    );
  }

  const group = findTweetActionGroup(container);
  if (!group) return;
  const lightbox =
    container.matches(DIALOG_SELECTOR) && /\/(photo|video)\//.test(window.location.pathname);
  const count = lightbox ? 1 : images.length || videos.length;
  mount(
    group,
    <UniversalDownloadButton
      key={tweetId}
      tweetContainer={container}
      mediaType={images.length ? "image" : "video"}
      count={count}
    />,
    "toolbar",
  );
}

function syncButtons(scope: HTMLElement) {
  const previous = mounts.get(scope);
  const next = new Map<HTMLElement, HTMLElement>();
  renderButtons(scope, (host, component, kind) => {
    if (next.has(host)) return;
    let root = previous?.get(host);
    if (root?.parentElement === host) {
      previous?.delete(host);
    } else {
      root = document.createElement("div");
      root.dataset.xDownloaderRoot = kind;
      if (kind === "hover") {
        if (getComputedStyle(host).position === "static") host.style.position = "relative";
      } else {
        root.style.cssText = "display: inline-flex; align-items: center; margin-left: auto;";
      }
      host.appendChild(root);
    }
    next.set(host, root);
    render(component, root);
  });

  previous?.forEach(unmount);
  if (next.size) mounts.set(scope, next);
  else mounts.delete(scope);
}

export function watchForTimelineContent(): void {
  const style = document.createElement("style");
  style.textContent = ':not(:hover) > [data-x-downloader-root="hover"] { display: none; }';
  document.head.appendChild(style);

  const pendingButtons = new Set<HTMLElement>();
  const pendingAuthors = new Set<HTMLElement>();
  let frame: number | undefined;
  const schedule = () => {
    if (frame !== undefined || (!pendingButtons.size && !pendingAuthors.size)) return;
    frame = requestAnimationFrame(() => {
      frame = undefined;
      // 延迟到下一帧再判断连接状态，避免同帧移动节点导致卸载和重复订阅。
      pendingAuthors.forEach((scope) => {
        if (scope.isConnected && scope.matches(TWEET_SELECTOR)) setupFollowBadgeForTweet(scope);
        else removeTweetFollowBadge(scope);
      });
      pendingAuthors.clear();
      pendingButtons.forEach(syncButtons);
      pendingButtons.clear();
    });
  };

  const queueScope = (scope: HTMLElement) => {
    pendingAuthors.add(scope);
    pendingButtons.add(scope);
  };

  // 移除时子节点已经失去原来的祖先，需同时更新 mutation.target 所属的推文。
  const collect = (element: HTMLElement, parent: HTMLElement | null) => {
    const owner = findTweetContainer(element);
    if (parent && owner !== parent) queueScope(parent);
    if (owner) {
      if (owner === element || element.matches('a[href*="/status/"]')) queueScope(owner);
      else if (element.closest(USER_NAME_SELECTOR)) pendingAuthors.add(owner);
      else pendingButtons.add(owner);
    }
    if (element instanceof HTMLImageElement && ((!owner && !parent) || mounts.has(element))) {
      pendingButtons.add(element);
    }
  };

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      const target = mutation.target;
      if (
        !(target instanceof HTMLElement) ||
        target.closest(`${ROOT_SELECTOR}, ${COMPOSER_SELECTOR}`)
      )
        continue;
      const owner = findTweetContainer(target);
      if (mutation.type === "attributes") {
        if (mutation.attributeName === "data-href" || target.tagName === "ARTICLE") {
          queueScope(target);
          // 推文身份可能晚于图片出现，收回此时已归属推文的独立图片挂载点。
          if (owner === target) {
            target.querySelectorAll<HTMLImageElement>(IMAGE_SELECTOR).forEach((image) => {
              if (mounts.has(image)) pendingButtons.add(image);
            });
          }
        }
        // 属性被清空后元素不再匹配选择器，也要撤销原挂载点。
        if (owner && target instanceof HTMLAnchorElement) queueScope(owner);
        else if (
          owner &&
          (target instanceof HTMLImageElement || mutation.attributeName === "data-press-control")
        ) {
          pendingButtons.add(owner);
        } else if (target.matches(CONTENT_SELECTOR) || mounts.has(target)) collect(target, null);
        continue;
      }

      // 操作栏和作者栏可晚于媒体插入。忽略计数动画、文本和脚本生成的子树。
      const inspect = (node: Node) => {
        if (!(node instanceof HTMLElement)) return;
        if (node.matches(ROOT_SELECTOR)) {
          if (owner && !node.isConnected) pendingButtons.add(owner);
          return;
        }
        // 详情页 article 脱离导航节点后已无法再通过父子选择器匹配。
        if (node.tagName === "ARTICLE" && !node.isConnected) queueScope(node);
        if (node.matches(CONTENT_SELECTOR)) collect(node, owner);
        if (node.firstElementChild) {
          node
            .querySelectorAll<HTMLElement>(CONTENT_SELECTOR)
            .forEach((child) => collect(child, owner));
        }
        if (
          owner &&
          target.closest(USER_NAME_SELECTOR) &&
          (!node.isConnected || !node.matches(".x-downloader-follow-badge"))
        ) {
          pendingAuthors.add(owner);
        }
      };
      mutation.addedNodes.forEach(inspect);
      mutation.removedNodes.forEach(inspect);
    }
    schedule();
  });

  document
    .querySelectorAll<HTMLElement>(`${CONTAINER_SELECTOR}, ${IMAGE_SELECTOR}`)
    .forEach((element) => collect(element, null));
  schedule();
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributeFilter: [
      "src",
      "poster",
      "data-href",
      "href",
      "data-testid",
      "data-engagement-action",
      "data-press-control",
    ],
  });
}
