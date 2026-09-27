import React from "react";
import { cn } from "../../utils/cn";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "accent" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", isLoading, children, disabled, ...props }, ref) => {
    const base = "inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] rounded-xl";
    
    const variants = {
      primary: "bg-[#0F766E] hover:bg-[#0D9488] text-white shadow-soft-sm hover:shadow-soft-md focus-visible:ring-teal-700",
      secondary: "bg-[#0284C7] hover:bg-[#0369A1] text-white shadow-soft-sm hover:shadow-soft-md focus-visible:ring-sky-600",
      accent: "bg-[#F59E0B] hover:bg-[#D97706] text-white shadow-soft-sm hover:shadow-soft-md focus-visible:ring-amber-500",
      outline: "border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 focus-visible:ring-slate-400",
      ghost: "text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus-visible:ring-slate-300",
      danger: "bg-rose-600 hover:bg-rose-700 text-white focus-visible:ring-rose-600",
    };

    const sizes = {
      sm: "h-9 px-3.5 text-xs min-h-[36px]",
      md: "h-11 px-5 text-sm min-h-[44px]",
      lg: "h-13 px-7 text-base min-h-[50px] font-semibold",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading ? (
          <span className="inline-flex items-center gap-2">
            <svg className="animate-spin h-4 w-4 text-current" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            <span>Loading...</span>
          </span>
        ) : (
          children
        )}
      </button>
    );
  }
);
Button.displayName = "Button";
