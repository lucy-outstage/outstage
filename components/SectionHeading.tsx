import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: Props) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent">
          {eyebrow}
        </div>
      )}
      <h2 className="mt-3 text-[28px] font-medium leading-[1.15] tracking-[-0.01em] text-ink md:text-[36px]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[16px] leading-relaxed text-slate md:text-[17px]">
          {description}
        </p>
      )}
    </div>
  );
}
