import { cn } from "@/lib/utils";

export function Cover({
  src,
  alt,
  fit = "cover",
  className,
}: {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[#2a2a2c] shadow-[0_6px_18px_rgba(0,0,0,0.34)] ring-1 ring-white/[0.06]",
        className
      )}
    >
      <img
        src={encodeURI(src)}
        alt={alt}
        className={cn(
          "h-full w-full",
          fit === "contain" ? "object-contain p-3" : "object-cover"
        )}
      />
    </div>
  );
}
