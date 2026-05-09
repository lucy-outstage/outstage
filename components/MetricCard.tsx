import { cn } from "@/lib/utils";

type Props = {
  value: string;
  label: string;
  className?: string;
};

export default function MetricCard({ value, label, className }: Props) {
  return (
    <div
      className={cn(
        "rounded-xl border border-line bg-white p-5 transition-colors hover:border-graphite/30",
        className
      )}
    >
      <div className="text-[24px] font-medium leading-none tracking-[-0.01em] text-ink md:text-[28px]">
        {value}
      </div>
      <div className="mt-2 text-[13px] leading-snug text-slate">{label}</div>
    </div>
  );
}
