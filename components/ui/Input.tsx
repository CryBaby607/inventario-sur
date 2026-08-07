import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const inputClasses = "w-full py-[0.6rem] px-[0.9rem] bg-surface-deep border border-border-subtle shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)] rounded-lg text-text-primary text-[13px] font-sans transition-all duration-200 ease-[var(--ease-snappy)] outline-none hover:border-border-default focus:border-accent focus:shadow-[inset_0_2px_4px_rgba(0,0,0,0.2),0_0_0_1px_var(--color-accent),0_0_12px_rgba(229,183,69,0.1)] focus:bg-surface-deepest";

export function Input({ label, className = "", id, ...props }: InputProps) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-[12px] font-medium text-text-secondary tracking-[0.02em] uppercase"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={inputClasses}
        {...props}
      />
    </div>
  );
}

/* Matching select styles for forms */
export const selectClasses = `
  ${inputClasses}
  appearance-none
  bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")]
  bg-no-repeat
  bg-[position:right_12px_center]
  pr-[2.2rem]
  cursor-pointer
`;
