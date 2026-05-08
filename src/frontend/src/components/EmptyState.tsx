import { cn } from "@/lib/utils";

export function EmptyState({
  icon,
  heading,
  subtext,
  action,
  className,
}: {
  icon: React.ReactNode;
  heading: string;
  subtext?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 py-16 text-center",
        className,
      )}
    >
      <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-muted text-muted-foreground">
        {icon}
      </div>
      <div>
        <p className="text-[13px] font-medium text-foreground">{heading}</p>
        {subtext && (
          <p className="text-[12px] text-muted-foreground mt-0.5">{subtext}</p>
        )}
      </div>
      {action && (
        <div className="mt-1 [&_button]:disabled:opacity-50 [&_button]:disabled:cursor-not-allowed [&_button]:focus-visible:ring-2 [&_button]:focus-visible:ring-primary [&_button]:focus-visible:ring-offset-2">
          {action}
        </div>
      )}
    </div>
  );
}
