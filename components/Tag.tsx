import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  variant?: "default" | "muted" | "outline";
  className?: string;
};

export default function Tag({
  children,
  variant = "default",
  className,
}: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium tracking-tight",
        variant === "default" && "bg-cream text-graphite",
        variant === "muted" && "bg-line-soft text-slate",
        variant === "outline" && "border border-line text-graphite",
        className
      )}
    >
      {children}
    </span>
  );
}
