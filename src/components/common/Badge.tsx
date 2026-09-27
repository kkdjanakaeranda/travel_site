import React from "react";
import { cn } from "../../utils/cn";

export interface BadgeProps {
  variant?: "primary" | "secondary" | "accent" | "slate" | "success" | "warning";
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ variant = "primary", children, className }) => {
  const variants = {
    primary: "bg-teal-50 text-teal-700 border-teal-200/60",
    secondary: "bg-sky-50 text-sky-700 border-sky-200/60",
    accent: "bg-amber-50 text-amber-800 border-amber-200/60",
    slate: "bg-slate-100 text-slate-700 border-slate-200",
    success: "bg-emerald-50 text-emerald-700 border-emerald-200",
    warning: "bg-orange-50 text-orange-700 border-orange-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
