import { cn } from "@/lib/utils";

export interface LogoProps {
  variant?: "default" | "light" | "dark";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  ariaLabel?: string;
}

const markSizes = {
  sm: "carbone-mark--sm",
  md: "carbone-mark--md",
  lg: "carbone-mark--lg",
  xl: "carbone-mark--xl",
};

export function Logo({
  variant = "default",
  size = "md",
  className,
  ariaLabel = "CARBONE",
}: LogoProps) {
  return (
    <img
      src="/carbone-logo.svg"
      alt={ariaLabel}
      className={cn(
        "carbone-logo-image",
        `carbone-logo-image--${size}`,
        variant === "light" && "carbone-logo-image--light",
        className
      )}
    />
  );
}

export function LogoMark({
  variant = "default",
  size = "md",
  className,
}: Omit<LogoProps, "ariaLabel">) {
  return (
    <span
      className={cn("carbone-mark", markSizes[size], className)}
      aria-hidden="true"
    >
      <img
        src="/carbone-mark.svg"
        alt=""
        className={cn(
          "carbone-mark-image",
          variant === "light" && "carbone-mark-image--light"
        )}
      />
    </span>
  );
}
