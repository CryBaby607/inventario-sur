import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
  size?: "sm" | "md" | "lg";
}

export function Button({
  children,
  className = "",
  variant = "primary",
  size = "md",
  disabled,
  ...props
}: ButtonProps) {
  const sizes = {
    sm: "px-3 py-1.5 text-[12px]",
    md: "px-4 py-2 text-[13px]",
    lg: "px-5 py-2.5 text-[14px]",
  };

  const variants = {
    primary: "bg-surface-deepest text-accent border border-border-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_2px_12px_rgba(229,183,69,0.15)] font-medium hover:bg-[#110e05] hover:border-accent/40 hover:shadow-[0_4px_16px_rgba(229,183,69,0.25)]",
    secondary: "bg-white/[0.03] text-text-primary border border-border-subtle font-normal shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] hover:bg-white-[0.06] hover:border-border-default",
    danger: "bg-danger/10 text-danger border border-danger/20 font-medium hover:bg-danger/15 hover:border-danger/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]",
  };

  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2 rounded-lg tracking-[0.02em] font-sans whitespace-nowrap
        transition-all duration-200 ease-[var(--ease-snappy)]
        ${sizes[size]}
        ${variants[variant]}
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:-translate-y-[1px] active:scale-[0.97] active:translate-y-0"}
        ${className}
      `}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
