import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Compass, Lock, Mail, ArrowRight, Sparkles } from "lucide-react";
import { useAuthStore } from "../../stores/useAuthStore";
import { useToastStore } from "../../stores/useToastStore";
import { Input } from "../../components/common/Input";
import { Button } from "../../components/common/Button";
import { updateSEO } from "../../utils/seo";

export const Login: React.FC = () => {
  const [searchParams] = useSearchParams();
  const redirectUrl = searchParams.get("redirect") || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuthStore();
  const { addToast } = useToastStore();
  const navigate = useNavigate();

  React.useEffect(() => {
    updateSEO("Log In | WanderLuxe", "Access your bookings, wishlist, and custom journeys.");
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      addToast("Please enter both email and password.", "error");
      return;
    }
    setLoading(true);
    try {
      await login(email, password);
      addToast("Welcome back to WanderLuxe!", "success");
      navigate(redirectUrl);
    } catch {
      addToast("Failed to authenticate. Please check credentials.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemo = () => {
    setEmail("alexander@example.com");
    setPassword("password123");
    addToast("Demo credentials filled!", "info");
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

        <form onSubmit={handleLogin} className="space-y-4">
          <Input
            label="Email Address"
            type="email"
            required
            icon={<Mail className="w-4 h-4" />}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
              required
              icon={<Lock className="w-4 h-4" />}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button type="submit" variant="primary" size="lg" isLoading={loading} className="w-full justify-center font-bold">
            <span>Sign In to Account</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </form>

        <div className="p-3 rounded-2xl bg-teal-50/70 border border-teal-100 flex items-center justify-between text-xs text-slate-700">
          <div>
            <strong className="text-teal-900">Demo Account:</strong> alexander@example.com
          </div>
          <button
            type="button"
            onClick={handleFillDemo}
            className="text-xs font-bold text-[#0F766E] hover:underline flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5" /> Auto Fill
          </button>
        </div>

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
