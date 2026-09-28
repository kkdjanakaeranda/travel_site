import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Compass, Lock, Mail, User, ArrowRight } from "lucide-react";
import { useAuthStore } from "../../stores/useAuthStore";
import { useToastStore } from "../../stores/useToastStore";
import { Input } from "../../components/common/Input";
import { Button } from "../../components/common/Button";
import { updateSEO } from "../../utils/seo";

const registerSchema = z.object({
  name: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().min(1, "Email is required").email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type RegisterFormData = z.infer<typeof registerSchema>;

export const Register: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const { register: registerUser } = useAuthStore();
  const { addToast } = useToastStore();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  React.useEffect(() => {
    updateSEO("Register Account | WanderLuxe", "Join WanderLuxe Society for exclusive travel benefits.");
  }, []);

  const onSubmit = async (data: RegisterFormData) => {
    setLoading(true);
    try {
      await registerUser(data.name, data.email, data.password);
      addToast("Account created successfully! Welcome to WanderLuxe.", "success");
      navigate("/dashboard");
    } catch {
      addToast("Registration failed. Please try again.", "error");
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
          <h1 className="text-2xl font-bold font-display text-slate-900">Create an Account</h1>
          <p className="text-xs text-slate-500">Save custom trips, track bookings, and access member rates.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Full Name"
            icon={<User className="w-4 h-4" />}
            placeholder="Jane Doe"
            {...register("name")}
            error={errors.name?.message}
          />
          <Input
            label="Email Address"
            type="email"
            icon={<Mail className="w-4 h-4" />}
            placeholder="jane@example.com"
            {...register("email")}
            error={errors.email?.message}
          />
          <Input
            label="Create Password"
            type="password"
            icon={<Lock className="w-4 h-4" />}
            placeholder="••••••••"
            {...register("password")}
            error={errors.password?.message}
          />

          <Button type="submit" variant="primary" size="lg" isLoading={loading} className="w-full justify-center font-bold">
            <span>Register & Start Exploring</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </form>

        <p className="text-xs text-center text-slate-500">
          Already have an account?{" "}
          <Link to="/login" className="font-bold text-[#0F766E] hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};
