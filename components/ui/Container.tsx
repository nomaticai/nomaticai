import { cn } from "@/lib/utils";

/** Standard content container with responsive side margins from DESIGN.md. */
export function Container({
  className,
  as: Tag = "div",
  children,
}: {
  className?: string;
  as?: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full max-w-7xl px-margin-mobile md:px-margin-desktop",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Vertical section with the standard 96–160px rhythm. */
export function Section({
  className,
  children,
  id,
}: {
  className?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className={cn("py-24", className)}>
      {children}
    </section>
  );
}
