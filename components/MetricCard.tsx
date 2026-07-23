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
        "lift rounded-[18px] border border-line bg-white p-6 hover:border-graphite/25 hover:shadow-[0_2px_8px_rgba(0,0,0,0.04),0_18px_40px_-24px_rgba(0,0,0,0.2)]",
        className
      )}
    >
      <div className="text-[28px] font-semibold leading-none tracking-[-0.03em] text-ink md:text-[34px]">
        {value}
      </div>
      <div className="mt-2.5 text-[13px] leading-snug text-slate">{label}</div>
    </div>
  );
}
