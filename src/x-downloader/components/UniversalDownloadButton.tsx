import { useState } from "preact/hooks";
import { useDownloaderSettings } from "../hooks/useDownloaderSettings";
import { styled, i18n, message } from "../../shared";
import { getTweetIdentity, likeTweet } from "../utils";
import { downloadTweetMedia } from "../utils/mediaDownload";

interface UniversalDownloadButtonProps {
  tweetContainer: HTMLElement;
  mediaType: "image" | "video";
  count: number;
}

const InlineButton = styled("button")`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34.75px;
  height: 34.75px;
  border-radius: 50%;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s ease;
  color: rgb(113, 118, 123);

  &:hover:not(:disabled) {
    background-color: rgba(29, 155, 240, 0.1);
    color: rgb(29, 155, 240);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;

const DownloadIcon = styled("svg")`
  width: 18.75px;
  height: 18.75px;
  fill: currentColor;
`;

export function UniversalDownloadButton({
  tweetContainer,
  mediaType,
  count,
}: UniversalDownloadButtonProps) {
  const { settings } = useDownloaderSettings();
  const [isDownloading, setIsDownloading] = useState(false);
  if (!settings.showUniversalDownloadButton) return null;

  const getTitle = () => {
    if (isDownloading) return i18n.t("ui.downloading");
    if (mediaType === "image") {
      return count > 1 ? i18n.t("ui.downloadImages", { count }) : i18n.t("ui.downloadImage");
    }
    return count > 1 ? i18n.t("ui.downloadVideos", { count }) : i18n.t("ui.downloadVideo");
  };

  const handleDownload = async (e: MouseEvent) => {
    if (isDownloading) return;
    e.stopPropagation();

    setIsDownloading(true);

    try {
      const { tweetId } = getTweetIdentity(tweetContainer);
      const downloaded = await downloadTweetMedia({ tweetContainer, settings });
      if (downloaded && settings.autoLikeOnDownload && tweetId) {
        const likeResult = await likeTweet(tweetContainer, tweetId);
        if (!likeResult.success && likeResult.message) {
          message.error(likeResult.message);
        }
      }
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <InlineButton onClick={handleDownload} disabled={isDownloading} title={getTitle()}>
      <DownloadIcon xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
      </DownloadIcon>
    </InlineButton>
  );
}
