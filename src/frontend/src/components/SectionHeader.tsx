import { cn } from "@/lib/utils";

export function SectionHeader({
  title,
  subtitle,
  actions,
  className,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-start justify-between gap-4 flex-shrink-0",
        className,
      )}
    >
      <div>
        <h1 className="text-body-md font-semibold text-foreground leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-caption text-muted-foreground mt-0.5">
            {subtitle}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex items-center gap-2 flex-shrink-0 [&_button]:focus-visible:ring-2 [&_button]:focus-visible:ring-primary [&_button]:focus-visible:ring-offset-2 [&_button]:disabled:opacity-50 [&_button]:disabled:cursor-not-allowed">
          {actions}
        </div>
      )}
    </div>
  );
}
