import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide";
};

/**
 * Editorial content container. Constrains width and applies consistent gutters.
 */
export default function Container({
  children,
  className,
  size = "default",
}: Props) {
  return (
    <div
      className={cn(
        "mx-auto px-6 md:px-8 lg:px-10",
        size === "narrow" && "max-w-3xl",
        size === "default" && "max-w-6xl",
        size === "wide" && "max-w-7xl",
        className
      )}
    >
      {children}
    </div>
  );
}
