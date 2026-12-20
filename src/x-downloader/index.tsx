// ==UserScript==
// @name         X(Twitter) Downloader
// @name:zh-CN   X（Twitter）下载器
// @author       mengshouer
// @version      1.3.3
// @description  For X(Twitter) add download buttons for images and videos. Settings available by hovering mouse to the bottom left corner or via Tampermonkey menu.
// @description:zh-CN  为 X(Twitter) 的图片和视频添加下载按钮。鼠标移入浏览器左下角或油猴菜单可打开设置。
// @include      *://twitter.com/*
// @include      *://*.twitter.com/*
// @include      *://x.com/*
// @include      *://*.x.com/*
// @license      GPL-3.0 License
// @namespace    https://github.com/mengshouer/UserScripts
// @grant        GM_registerMenuCommand
// @grant        unsafeWindow
// @run-at       document-start
// ==/UserScript==

import { render } from "preact";
import { App } from "./components/App";
import "./i18n"; // 导入包含所有语言的 i18n
import { watchForTimelineContent } from "./timeline";
import { initializeFollowBadgeSystem } from "./utils/followBadge";
import { initializeManualLikeDownload } from "./utils/manualLikeDownload";
import { installFollowStateInterceptor } from "./utils/followState";
import { installFavoriteTweetResponseInterceptor } from "./utils/favoriteTweetResponse";
import { STORAGE_KEY, OPEN_SETTINGS_EVENT, SETTINGS_CHANGE_EVENT } from "../shared";

installFavoriteTweetResponseInterceptor();
installFollowStateInterceptor();

// 注册油猴菜单命令
GM_registerMenuCommand("⚙️ Settings / 设置", () => {
  window.dispatchEvent(new CustomEvent(OPEN_SETTINGS_EVENT));
});

const getSettings = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");

/**
 * 初始化隐藏 Edit image 按钮的样式
 */
function initializeEditImageButtonStyle(): void {
  const styleId = "x-downloader-hide-edit-image";
  let styleElement = document.getElementById(styleId) as HTMLStyleElement | null;

  if (!styleElement) {
    styleElement = document.createElement("style");
    styleElement.id = styleId;
    document.head.appendChild(styleElement);
  }

  const updateStyle = () => {
    const settings = getSettings();
    if (settings.hideEditImageButton) {
      styleElement!.textContent = 'a[aria-label="Edit image"] { display: none !important; }';
    } else {
      styleElement!.textContent = "";
    }
  };

  // 初始更新
  updateStyle();

  // 监听设置变化
  window.addEventListener(SETTINGS_CHANGE_EVENT, updateStyle);
}

/**
 * 初始化应用
 */
function initializeApp(): void {
  // 创建应用容器
  const appContainer = document.createElement("div");
  appContainer.id = "x-downloader-app";
  document.body.appendChild(appContainer);

  // 渲染设置面板
  render(<App />, appContainer);

  // 初始化隐藏 Edit image 按钮的样式
  initializeEditImageButtonStyle();

  // 初始化关注状态标识
  initializeFollowBadgeSystem();

  // 初始化手动点赞后自动下载
  initializeManualLikeDownload();

  // 开始监听推文内容
  watchForTimelineContent();
}

// 等待 DOM 加载完成后初始化
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp);
} else {
  initializeApp();
}
