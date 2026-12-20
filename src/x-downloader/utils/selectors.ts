// 详情页主帖是导航节点下的原生 article，时间线里的排版用 article 则带 role="none"。
export const DETAIL_TWEET_SELECTOR =
  '[data-navigation-stop]:not([data-href]) > article:not([role="none"])';
export const TWEET_SELECTOR = [
  'article[data-testid="tweet"]',
  '[role="article"][data-href*="/status/"]',
  DETAIL_TWEET_SELECTOR,
].join(", ");
export const COMPOSER_SELECTOR = "[data-composer], [data-media-upload-dropzone]";
export const DIALOG_SELECTOR = '[role="dialog"]';
export const CONTAINER_SELECTOR = `${TWEET_SELECTOR}, ${DIALOG_SELECTOR}`;

// 控件用于定位操作栏，是否可以点击由按钮的当前状态决定。
export const LIKE_CONTROL_SELECTOR = [
  'button[data-testid="like"]',
  'button[data-testid="unlike"]',
  '[data-engagement-action="like"] button',
  'button[data-engagement-action="like"]',
].join(", ");

export const DETAIL_AUTHOR_SELECTOR = `${DETAIL_TWEET_SELECTOR} [data-anchor-to-hovered-child]`;
export const USER_NAME_SELECTOR = `[data-testid="User-Name"], [id$="-author"], ${DETAIL_AUTHOR_SELECTOR}`;
export const IMAGE_SELECTOR = 'img[src^="https://pbs.twimg.com/media/"]';
export const VIDEO_SELECTOR = "video";
// X 的 GIF 使用 MP4 播放，详情页不一定带 loop 或播放器 group。
export const GIF_VIDEO_SELECTOR =
  'video[src^="https://video.twimg.com/tweet_video/"], video[poster^="https://pbs.twimg.com/tweet_video_thumb/"]';
export const VIDEO_GROUP_SELECTOR = '[role="group"][data-press-control]';
