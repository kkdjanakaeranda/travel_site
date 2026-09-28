import React, { useState } from "react";
import { User, Mail, Phone, MapPin, Save } from "lucide-react";
import { useAuthStore } from "../../stores/useAuthStore";
import { useToastStore } from "../../stores/useToastStore";
import { Input } from "../../components/common/Input";
import { Button } from "../../components/common/Button";

export const DashboardProfile: React.FC = () => {
  const { user, updateProfile } = useAuthStore();
  const { addToast } = useToastStore();

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    country: user?.country || "",
    bio: user?.bio || "",
  });
  const [saving, setSaving] = useState(false);

  React.useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        country: user.country || "",
        bio: user.bio || "",
      });
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await updateProfile(formData);
    setSaving(false);
    addToast("Profile details updated successfully!", "success");
  };

  return (
    <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-soft-sm space-y-6">
      <div>
        <h2 className="text-xl font-bold font-display text-slate-900">Personal Profile</h2>
        <p className="text-xs text-slate-500">Update your travel profile credentials and preferences.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <Input
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Phone / WhatsApp"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
          <Input
            label="Country"
            value={formData.country}
            onChange={(e) => setFormData({ ...formData, country: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
            About You / Travel Bio
          </label>
          <textarea
            rows={4}
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            className="w-full rounded-xl border border-slate-200 p-3.5 text-xs text-slate-800 focus:outline-none focus:border-[#0F766E]"
          />
        </div>

        <div className="pt-4 flex justify-end">
          <Button type="submit" variant="primary" isLoading={saving} className="gap-2">
            <Save className="w-4 h-4" /> Save Profile Changes
          </Button>
        </div>
      </form>
    </div>
  );
};
