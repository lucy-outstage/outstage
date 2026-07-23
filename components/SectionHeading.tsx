import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: Props) {
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "text-[13px] font-semibold uppercase tracking-[0.12em]",
            dark ? "text-white/50" : "text-mute"
          )}
        >
          {eyebrow}
        </div>
      )}
      <h2
        className={cn(
          "mt-3 text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.02em] md:text-[44px]",
          dark ? "text-white" : "text-ink"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-[18px] leading-relaxed md:text-[20px]",
            dark ? "text-white/60" : "text-slate"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
