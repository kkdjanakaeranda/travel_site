import React from "react";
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
