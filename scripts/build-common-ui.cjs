const fs = require("fs");
const path = require("path");

// 1. Button.tsx
const buttonCode = `import React from "react";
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
`;

// 2. Input.tsx
const inputCode = `import React from "react";
import { cn } from "../../utils/cn";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, icon, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\\s+/g, "-") : undefined);

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label htmlFor={inputId} className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {icon && <div className="absolute left-3.5 text-slate-400 pointer-events-none flex items-center">{icon}</div>}
          <input
            id={inputId}
            ref={ref}
            className={cn(
              "w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-teal-700/20 disabled:bg-slate-50 disabled:cursor-not-allowed",
              icon && "pl-10",
              error && "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20",
              className
            )}
            {...props}
          />
        </div>
        {error && <p className="text-xs text-rose-500 mt-1">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";
`;

// 3. Badge.tsx
const badgeCode = `import React from "react";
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
`;

// 4. StarRating.tsx
const starRatingCode = `import React from "react";
import { Star } from "lucide-react";
import { cn } from "../../utils/cn";

interface StarRatingProps {
  rating: number;
  maxStars?: number;
  reviewCount?: number;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  maxStars = 5,
  reviewCount,
  showText = true,
  size = "md",
  className,
}) => {
  const iconSizes = {
    sm: "w-3.5 h-3.5",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };

  return (
    <div className={cn("inline-flex items-center gap-1.5", className)}>
      <div className="flex items-center text-amber-400">
        {Array.from({ length: maxStars }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              iconSizes[size],
              i < Math.floor(rating) ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"
            )}
          />
        ))}
      </div>
      {showText && (
        <span className="text-xs font-semibold text-slate-700">
          {rating.toFixed(1)}
          {reviewCount !== undefined && <span className="font-normal text-slate-500 ml-1">({reviewCount})</span>}
        </span>
      )}
    </div>
  );
};
`;

// 5. ImageWithFallback.tsx
const imageCode = `import React, { useState } from "react";
import { cn } from "../../utils/cn";
import { Compass } from "lucide-react";

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt = "Travel destination",
  className,
  fallbackSrc,
  ...props
}) => {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const fallback =
    fallbackSrc ||
    "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80";

  return (
    <div className={cn("relative overflow-hidden bg-slate-100", className)}>
      {!loaded && !error && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-100 animate-pulse text-slate-300">
          <Compass className="w-8 h-8 animate-spin" />
        </div>
      )}
      <img
        src={error ? fallback : src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={cn(
          "w-full h-full object-cover transition-opacity duration-300",
          loaded ? "opacity-100" : "opacity-0",
          className
        )}
        {...props}
      />
    </div>
  );
};
`;

// 6. LoadingSpinner.tsx
const spinnerCode = `import React from "react";
import { cn } from "../../utils/cn";

export const LoadingSpinner: React.FC<{ text?: string; className?: string }> = ({
  text = "Loading travel experiences...",
  className,
}) => {
  return (
    <div className={cn("flex flex-col items-center justify-center p-12 text-center", className)}>
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-4 border-slate-200"></div>
        <div className="absolute inset-0 rounded-full border-4 border-[#0F766E] border-t-transparent animate-spin"></div>
      </div>
      {text && <p className="mt-4 text-sm font-medium text-slate-600 animate-pulse">{text}</p>}
    </div>
  );
};
`;

// 7. EmptyState.tsx
const emptyStateCode = `import React from "react";
import { Compass } from "lucide-react";
import { Button } from "./Button";
import { cn } from "../../utils/cn";

interface EmptyStateProps {
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionText,
  onAction,
  icon,
  className,
}) => {
  return (
    <div className={cn("flex flex-col items-center justify-center text-center p-12 bg-white rounded-2xl border border-slate-200/80 shadow-soft-sm", className)}>
      <div className="w-16 h-16 rounded-2xl bg-teal-50 flex items-center justify-center text-[#0F766E] mb-4">
        {icon || <Compass className="w-8 h-8" />}
      </div>
      <h3 className="text-lg font-bold text-slate-800 mb-1">{title}</h3>
      <p className="text-sm text-slate-500 max-w-md mb-6">{description}</p>
      {actionText && onAction && (
        <Button variant="primary" onClick={onAction}>
          {actionText}
        </Button>
      )}
    </div>
  );
};
`;

// 8. Modal.tsx
const modalCode = `import React, { useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "../../utils/cn";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl";
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = "lg",
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const maxW = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    "2xl": "max-w-2xl",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div
        className={cn(
          "relative z-10 w-full rounded-2xl bg-white p-6 shadow-soft-xl border border-slate-100 max-h-[90vh] overflow-y-auto transform transition-all",
          maxW[maxWidth]
        )}
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
          {title && <h3 className="text-lg font-bold text-slate-900">{title}</h3>}
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors ml-auto"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};
`;

// 9. ToastContainer.tsx
const toastContainerCode = `import React from "react";
import { useToastStore } from "../../stores/useToastStore";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { cn } from "../../utils/cn";

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToastStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            "pointer-events-auto flex items-center gap-3 p-4 rounded-xl shadow-soft-lg border bg-white transition-all transform animate-slide-up",
            toast.type === "success" && "border-teal-200 text-teal-900",
            toast.type === "error" && "border-rose-200 text-rose-900",
            toast.type === "info" && "border-sky-200 text-sky-900"
          )}
        >
          {toast.type === "success" && <CheckCircle2 className="w-5 h-5 text-[#0F766E] shrink-0" />}
          {toast.type === "error" && <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />}
          {toast.type === "info" && <Info className="w-5 h-5 text-[#0284C7] shrink-0" />}
          <p className="text-xs font-medium text-slate-800 flex-1">{toast.message}</p>
          <button
            onClick={() => removeToast(toast.id)}
            className="text-slate-400 hover:text-slate-600 p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
`;

fs.writeFileSync(path.resolve(__dirname, "../src/components/common/Button.tsx"), buttonCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/components/common/Input.tsx"), inputCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/components/common/Badge.tsx"), badgeCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/components/common/StarRating.tsx"), starRatingCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/components/common/ImageWithFallback.tsx"), imageCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/components/common/LoadingSpinner.tsx"), spinnerCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/components/common/EmptyState.tsx"), emptyStateCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/components/common/Modal.tsx"), modalCode, "utf8");
fs.writeFileSync(path.resolve(__dirname, "../src/components/common/ToastContainer.tsx"), toastContainerCode, "utf8");

console.log("All common components generated successfully in src/components/common/!");
