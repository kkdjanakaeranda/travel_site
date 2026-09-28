import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Save } from "lucide-react";
import { useAuthStore } from "../../stores/useAuthStore";
import { useToastStore } from "../../stores/useToastStore";
import { Input } from "../../components/common/Input";
import { Button } from "../../components/common/Button";

const profileSchema = z.object({
  name: z.string().min(2, "Full name is required"),
  email: z.string().min(1, "Email is required").email("Valid email address is required"),
  phone: z.string().optional(),
  country: z.string().optional(),
  bio: z.string().optional(),
});

type ProfileFormData = z.infer<typeof profileSchema>;

export const DashboardProfile: React.FC = () => {
  const { user, updateProfile } = useAuthStore();
  const { addToast } = useToastStore();
  const [saving, setSaving] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      country: user?.country || "",
      bio: user?.bio || "",
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        country: user.country || "",
        bio: user.bio || "",
      });
    }
  }, [user, reset]);

  const onSubmit = async (data: ProfileFormData) => {
    setSaving(true);
    await updateProfile(data);
    setSaving(false);
    addToast("Profile details updated successfully!", "success");
  };

  return (
    <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-soft-sm space-y-6">
      <div>
        <h2 className="text-xl font-bold font-display text-slate-900">Personal Profile</h2>
        <p className="text-xs text-slate-500">Update your travel profile credentials and preferences.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Full Name"
            {...register("name")}
            error={errors.name?.message}
          />
          <Input
            label="Email Address"
            type="email"
            {...register("email")}
            error={errors.email?.message}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Phone / WhatsApp"
            {...register("phone")}
            error={errors.phone?.message}
          />
          <Input
            label="Country"
            {...register("country")}
            error={errors.country?.message}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
            About You / Travel Bio
          </label>
          <textarea
            rows={4}
            {...register("bio")}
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
