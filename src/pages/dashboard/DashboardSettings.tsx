import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Save } from "lucide-react";
import { Button } from "../../components/common/Button";
import { useToastStore } from "../../stores/useToastStore";

const settingsSchema = z.object({
  currency: z.enum(["USD ($)", "EUR (€)", "GBP (£)", "LKR (Rs)", "AUD ($)"]),
  bookingNotifications: z.boolean(),
  newsletterDispatches: z.boolean(),
});

type SettingsFormData = z.infer<typeof settingsSchema>;

const SETTINGS_KEY = "wanderluxe_user_settings";

export const DashboardSettings: React.FC = () => {
  const { addToast } = useToastStore();

  const {
    register,
    handleSubmit,
    reset,
  } = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      currency: "USD ($)",
      bookingNotifications: true,
      newsletterDispatches: true,
    },
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        reset(parsed);
      }
    } catch {
      // Use defaults
    }
  }, [reset]);

  const onSubmit = (data: SettingsFormData) => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(data));
      addToast("Preferences and notification rules updated successfully!", "success");
    } catch {
      addToast("Failed to save settings.", "error");
    }
  };

  return (
    <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-soft-sm space-y-6">
      <div>
        <h2 className="text-xl font-bold font-display text-slate-900">Account Settings</h2>
        <p className="text-xs text-slate-500">Configure your regional currencies and notification preferences.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
            Default Display Currency
          </label>
          <select
            {...register("currency")}
            className="w-full max-w-xs rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-[#0F766E]"
          >
            <option value="USD ($)">USD ($) - US Dollar</option>
            <option value="EUR (€)">EUR (€) - Euro</option>
            <option value="GBP (£)">GBP (£) - British Pound</option>
            <option value="LKR (Rs)">LKR (Rs) - Sri Lankan Rupee</option>
            <option value="AUD ($)">AUD ($) - Australian Dollar</option>
          </select>
        </div>

        <div className="pt-4 border-t border-slate-100 space-y-3">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Notification Alerts
          </label>

          <label className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 cursor-pointer">
            <span className="text-xs font-medium text-slate-800">Booking status & schedule departure reminders</span>
            <input
              type="checkbox"
              {...register("bookingNotifications")}
              className="accent-[#0F766E] w-4 h-4 cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 cursor-pointer">
            <span className="text-xs font-medium text-slate-800">WanderLuxe exclusive magazine field dispatches</span>
            <input
              type="checkbox"
              {...register("newsletterDispatches")}
              className="accent-[#0F766E] w-4 h-4 cursor-pointer"
            />
          </label>
        </div>

        <div className="pt-4 flex justify-end">
          <Button type="submit" variant="primary" className="gap-2">
            <Save className="w-4 h-4" /> Save Preferences
          </Button>
        </div>
      </form>
    </div>
  );
};
