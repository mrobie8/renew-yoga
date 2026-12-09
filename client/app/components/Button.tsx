import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href?: string;
  variant?: "primary" | "outline" | "charcoal";
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
  size?: "md" | "sm";
};

const VARIANTS = {
  primary:
    "bg-light-primary text-light-on-primary hover:bg-light-on-primary-container",
  outline:
    "border border-light-on-surface text-light-on-surface hover:bg-light-on-surface hover:text-light-surface",
  charcoal:
    "border border-light-secondary bg-light-secondary text-light-on-secondary hover:bg-light-primary hover:border-light-primary",
};

const SIZES = {
  md: "min-h-[44px] px-[24px] py-[10px] text-[14px]",
  sm: "min-h-[40px] px-[16px] py-[6px] text-[13px]",
};

export default function Button({
  href,
  variant = "primary",
  size = "md",
  type = "button",
  onClick,
  disabled,
  className = "",
  children,

  
}: Props) {
  const classes = `inline-flex items-center justify-center rounded-[8px] font-body leading-[20px] tracking-[0.25px] font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary disabled:opacity-40 disabled:pointer-events-none ${SIZES[size]} ${VARIANTS[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {children}
    </button>
  );
}
