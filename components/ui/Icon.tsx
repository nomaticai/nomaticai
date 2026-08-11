import { cn } from "@/lib/utils";

/** Material Symbols Outlined icon (font loaded in the root layout). */
export function Icon({
  name,
  className,
  filled,
  ...props
}: {
  name: string;
  className?: string;
  filled?: boolean;
} & React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      aria-hidden="true"
      className={cn("material-symbols-outlined select-none", className)}
      style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
      {...props}
    >
      {name}
    </span>
  );
}
