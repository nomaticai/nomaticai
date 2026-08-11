import { Icon } from "./Icon";
import { cn } from "@/lib/utils";

/**
 * Self-contained visual placeholder used where real photography/illustration
 * will be dropped in later. Uses the brand blueprint grid + mint tint so the
 * layout reads correctly without hotlinking external stock images.
 */
export function Placeholder({
  icon = "image",
  label,
  className,
  ratio = "aspect-[4/3]",
}: {
  icon?: string;
  label?: string;
  className?: string;
  ratio?: string;
}) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-xl bg-nomatic-mint-light blueprint-bg flex flex-col items-center justify-center text-nomatic-navy/40",
        ratio,
        className,
      )}
      role="img"
      aria-label={label || "Placeholder image"}
    >
      <Icon name={icon} className="text-5xl" />
      {label && (
        <span className="mt-2 text-xs font-geist uppercase tracking-widest">
          {label}
        </span>
      )}
    </div>
  );
}
