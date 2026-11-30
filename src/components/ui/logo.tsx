import Image from "next/image";
import { cn } from "@/lib/utils";

export interface LogoProps {
  variant?: "default" | "light" | "dark";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  ariaLabel?: string;
}

const sizes = {
  sm: 30,
  md: 40,
  lg: 56,
  xl: 80,
};

export function Logo({
  variant = "default",
  size = "md",
  className,
  ariaLabel = "CARBONE",
}: LogoProps) {
  return (
    <span
      role="img"
      aria-label={ariaLabel}
      className={cn("inline-flex items-center gap-3", className)}
    >
      <LogoMark variant={variant} size={size} />
      <span
        className={cn(
          "font-display font-bold tracking-tight",
          size === "sm" ? "text-lg" : size === "md" ? "text-2xl" : size === "lg" ? "text-3xl" : "text-5xl",
          variant === "light" ? "text-white" : "text-[var(--color-fg)]"
        )}
      >
        CARBONE
      </span>
    </span>
  );
}

export function LogoMark({
  variant = "default",
  size = "md",
  className,
}: Omit<LogoProps, "ariaLabel">) {
  const dimension = sizes[size];
  const filter =
    variant === "light"
      ? "brightness(0) invert(1)"
      : variant === "dark"
        ? "brightness(0)"
        : undefined;

  return (
    <span
      className={cn("inline-flex shrink-0", className)}
      style={{ width: dimension, height: dimension }}
      aria-hidden="true"
    >
      <Image
        src="/carbone-logo.png"
        alt=""
        width={dimension}
        height={dimension}
        sizes={dimension + "px"}
        className="h-full w-full object-contain"
        style={filter ? { filter } : undefined}
      />
    </span>
  );
}
