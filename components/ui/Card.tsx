import { cn } from "@/lib/utils";

/**
 * Feature card — white surface, soft navy shadow, 8px radius (rounded-xl in
 * this token set), optional hover-lift.
 */
export function Card({
  className,
  hover = true,
  children,
  ...props
}: {
  className?: string;
  hover?: boolean;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "bg-white rounded-xl diffused-shadow p-8",
        hover && "hover-lift",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/** Section card — light mint background, no shadow, for secondary info. */
export function SectionCard({
  className,
  children,
  ...props
}: {
  className?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "bg-nomatic-mint-light rounded-xl p-8 border border-nomatic-mint/20",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/** Small Geist-font chip/badge with light-mint bg + navy text. */
export function Badge({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-lg bg-nomatic-mint-light text-nomatic-navy font-geist font-semibold text-xs px-3 py-1 tracking-wide",
        className,
      )}
    >
      {children}
    </span>
  );
}
