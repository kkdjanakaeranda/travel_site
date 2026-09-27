import React from "react";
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
