// Modified by the ArtArk fork to use its app mark.
import type { ZCodeAppLogoProps } from "@/components/mobile-ui/contract.js";
import { cn } from "@/components/lib/utils.js";
import artArkMark from "@/assets/artark-mark.png";

/**
 * 桌面端同款应用图标，使用深色底座保持标志对比度。
 * 装饰性图片：调用方负责在旁边给出可读的品牌文字，避免屏幕阅读器重复朗读。
 */
export function ZCodeAppLogo({ className }: ZCodeAppLogoProps) {
  return (
    <span
      aria-hidden="true"
      data-app-logo="zcode"
      className={cn("inline-flex shrink-0 items-center justify-center rounded bg-[#151718]", className)}
    >
      <img src={artArkMark} alt="" draggable={false} className="w-4/5 select-none" />
    </span>
  );
}
