/**
 * Pixiv 下载逻辑
 */

import { gmDownloadFile, downloadGuard, message, i18n } from "../../shared";
import type { PixivArtworkInfo, ImageUrlInfo, PixivDownloaderSettings } from "../types";
import { generatePixivFileName } from "./pixivParser";

export interface DownloadResult {
  success: number;
  failed: { pageIndex: number; error: unknown }[];
}

/**
 * 检查关键字段是否为空，返回缺失字段列表
 */
function checkMissingFields(artworkInfo: PixivArtworkInfo): string[] {
  const fields: [string, string][] = [
    ["ArtworkId", artworkInfo.artworkId],
    ["AuthorId", artworkInfo.authorId],
  ];
  const missing = fields.filter(([, v]) => !v).map(([k]) => k);
  if (missing.length > 0) {
    console.warn(`[Pixiv Downloader] Fields unresolved: ${missing.join(", ")}`);
  }
  return missing;
}

/**
 * 下载单张图片
 */
export async function downloadSingleImage(
  imageInfo: ImageUrlInfo,
  artworkInfo: PixivArtworkInfo,
  settings: PixivDownloaderSettings,
  showSuccessMessage: boolean = true,
  skipFieldWarning: boolean = false,
): Promise<void> {
  try {
    if (!skipFieldWarning) {
      const missing = checkMissingFields(artworkInfo);
      if (missing.length > 0) {
        message.warning(i18n.t("ui.fieldMissing", { fields: missing.join(", ") }));
      }
    }

    const filename = generatePixivFileName(settings.fileName, artworkInfo, imageInfo.pageIndex);

    await gmDownloadFile(imageInfo.originalUrl, `${filename}.${imageInfo.extension}`, {
      headers: { Referer: "https://www.pixiv.net/" },
    });

    console.log("[Pixiv Downloader] 下载成功:", filename);
    if (showSuccessMessage) {
      message.success(i18n.t("ui.downloadSuccess"));
    }
  } catch (error) {
    console.error("[Pixiv Downloader] 下载失败:", error);
    message.error(i18n.t("ui.downloadError"));
    throw error;
  }
}

/**
 * 批量下载所有图片
 */
export async function downloadAllImages(
  imageUrls: ImageUrlInfo[],
  artworkInfo: PixivArtworkInfo,
  settings: PixivDownloaderSettings,
  onProgress?: (current: number, total: number) => void,
): Promise<DownloadResult> {
  const total = imageUrls.length;
  const result: DownloadResult = { success: 0, failed: [] };

  // 批量下载前统一校验一次
  const missing = checkMissingFields(artworkInfo);
  if (missing.length > 0) {
    message.warning(i18n.t("ui.fieldMissing", { fields: missing.join(", ") }));
  }

  downloadGuard.add();

  try {
    for (let i = 0; i < total; i++) {
      const imageInfo = imageUrls[i];
      if (!imageInfo) continue;

      // 更新进度
      if (onProgress) {
        onProgress(i + 1, total);
      }

      // 下载图片
      try {
        await downloadSingleImage(imageInfo, artworkInfo, settings, false, true);
        result.success++;
      } catch (error) {
        result.failed.push({ pageIndex: imageInfo.pageIndex, error });
      }

      // 添加延迟避免触发限流 (除了最后一张)
      if (i < total - 1) {
        await new Promise((resolve) => setTimeout(resolve, 500));
      }
    }
  } finally {
    downloadGuard.remove();
  }

  console.log(
    `[Pixiv Downloader] 下载完成: 成功 ${result.success} 张, 失败 ${result.failed.length} 张`,
  );
  return result;
}
