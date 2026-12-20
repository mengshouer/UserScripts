import { useState } from "preact/hooks";
import { i18n, message } from "../../shared";
import type { DownloaderSettings } from "../types";
import { getButtonPositionStyle, likeTweet } from "../utils";
import { useDownloaderSettings } from "../hooks/useDownloaderSettings";
import { DownloadButton } from "./DownloadButton";
import { downloadVideoMedia } from "../utils/mediaDownload";
import { findTweetContainer, isInsideQuoteTweet } from "../utils/tweetDom";

interface VideoDownloadButtonProps {
  video: HTMLVideoElement;
  tweetContainer: HTMLElement;
}

interface VideoDownloadOptions {
  setIsDownloading: (downloading: boolean) => void;
  src: string | undefined;
  tweetContainer: HTMLElement;
  settings: DownloaderSettings;
  isShiftPressed?: boolean;
}

export const handleVideoDownload = async ({
  setIsDownloading,
  src,
  tweetContainer,
  settings,
  isShiftPressed = false,
}: VideoDownloadOptions): Promise<boolean> => {
  setIsDownloading(true);
  try {
    const downloadResult = await downloadVideoMedia({
      src,
      tweetContainer,
      settings,
      isShiftPressed,
    });

    if (
      downloadResult.success &&
      settings.autoLikeOnDownload &&
      downloadResult.tweetId &&
      !isShiftPressed
    ) {
      const likeResult = await likeTweet(tweetContainer, downloadResult.tweetId);
      if (!likeResult.success && likeResult.message) {
        message.error(likeResult.message);
      }
    }

    return downloadResult.success;
  } finally {
    setIsDownloading(false);
  }
};

export function VideoDownloadButton({ video, tweetContainer }: VideoDownloadButtonProps) {
  const { settings } = useDownloaderSettings();
  const [isDownloading, setIsDownloading] = useState(false);

  // 如果设置禁用了显示按钮，返回 null
  if (!settings.showVideoDownloadButton) {
    return null;
  }

  return (
    <DownloadButton
      isDownloading={isDownloading}
      onClick={async (_, isShiftPressed) => {
        if (findTweetContainer(video) !== tweetContainer || isInsideQuoteTweet(video)) return;
        await handleVideoDownload({
          setIsDownloading,
          src: video.src,
          tweetContainer,
          settings,
          isShiftPressed,
        });
      }}
      title={isDownloading ? i18n.t("ui.downloading") : i18n.t("ui.downloadVideo")}
      style={getButtonPositionStyle(settings)}
    />
  );
}
