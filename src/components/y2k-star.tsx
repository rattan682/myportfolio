import { cn } from "@/lib/utils";
import type { SVGProps } from "react";

export function Y2kStar({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={cn("shrink-0 fill-current", className)}
      {...props}
    >
      <path d="M12 0 14.4 9.6 24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4Z" />
    </svg>
  );
}
