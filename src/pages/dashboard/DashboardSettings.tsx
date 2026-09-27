import React, { useState } from "react";
import { Settings as SettingsIcon, Bell, Lock, Globe, Save } from "lucide-react";
import { Button } from "../../components/common/Button";
import { useToastStore } from "../../stores/useToastStore";

export const DashboardSettings: React.FC = () => {
  const { addToast } = useToastStore();
  const [currency, setCurrency] = useState("USD ($)");
  const [notifications, setNotifications] = useState(true);
  const [dispatches, setDispatches] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast("Preferences and notification rules updated!", "success");
  };

  return (
    <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-soft-sm space-y-6">
      <div>
        <h2 className="text-xl font-bold font-display text-slate-900">Account Settings</h2>
        <p className="text-xs text-slate-500">Configure your regional currencies and notification preferences.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
            Default Display Currency
          </label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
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
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
              className="accent-[#0F766E] w-4 h-4"
            />
          </label>

          <label className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 cursor-pointer">
            <span className="text-xs font-medium text-slate-800">WanderLuxe exclusive magazine field dispatches</span>
            <input
              type="checkbox"
              checked={dispatches}
              onChange={(e) => setDispatches(e.target.checked)}
              className="accent-[#0F766E] w-4 h-4"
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
