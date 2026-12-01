// Modified by the ArtArk fork to update product branding.
import { cn } from "@/components/lib/utils.js";
import artArkMark from "@/assets/artark-mark.png";

export function ZCodeAboutLogo({ className }: { className?: string }) {
  return (
    <span
      className={cn("block aspect-[109/51] w-[118px] shrink-0 bg-current", className)}
      style={{ mask: `url("${artArkMark}") center / contain no-repeat` }}
      aria-hidden="true"
    />
  );
}

export function ZCodeWordmarkLogo({ className }: { className?: string }) {
  return (
    <span className={cn("shrink-0 text-ui-lg font-semibold", className)} aria-hidden="true">
      ArtArk
    </span>
  );
}
