import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Compass, Lock, Mail, ArrowRight } from "lucide-react";
import { useAuthStore } from "../../stores/useAuthStore";
import { useToastStore } from "../../stores/useToastStore";
import { Input } from "../../components/common/Input";
import { Button } from "../../components/common/Button";
import { updateSEO } from "../../utils/seo";

const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const Login: React.FC = () => {
  const [searchParams] = useSearchParams();
  const redirectUrl = searchParams.get("redirect") || "/dashboard";

  const [loading, setLoading] = useState(false);

  const { login } = useAuthStore();
  const { addToast } = useToastStore();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  React.useEffect(() => {
    updateSEO("Log In | WanderLuxe", "Access your bookings, wishlist, and custom journeys.");
  }, []);

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    try {
      await login(data.email, data.password);
      addToast("Welcome back to WanderLuxe!", "success");
      navigate(redirectUrl);
    } catch {
      addToast("Failed to authenticate. Please check credentials.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-soft-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-teal-50 text-[#0F766E] flex items-center justify-center mx-auto mb-3">
            <Compass className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold font-display text-slate-900">Welcome Back</h1>
          <p className="text-xs text-slate-500">Sign in to manage your journeys, bookings, and wishlist.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Email Address"
            type="email"
            icon={<Mail className="w-4 h-4" />}
            placeholder="you@example.com"
            {...register("email")}
            error={errors.email?.message}
          />

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-700">Password</label>
              <Link to="/forgot-password" className="text-xs font-semibold text-[#0F766E] hover:underline">
                Forgot password?
              </Link>
            </div>
            <Input
              type="password"
              icon={<Lock className="w-4 h-4" />}
              placeholder="••••••••"
              {...register("password")}
              error={errors.password?.message}
            />
          </div>

          <Button type="submit" variant="primary" size="lg" isLoading={loading} className="w-full justify-center font-bold">
            <span>Sign In to Account</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </form>

        <p className="text-xs text-center text-slate-500">
          Don't have an account yet?{" "}
          <Link to="/register" className="font-bold text-[#0F766E] hover:underline">
            Create an Account
          </Link>
        </p>
      </div>
    </div>
  );
};
