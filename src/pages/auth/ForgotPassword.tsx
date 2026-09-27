import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Compass, Mail, ArrowLeft, CheckCircle2 } from "lucide-react";
import { Input } from "../../components/common/Input";
import { Button } from "../../components/common/Button";
import { useToastStore } from "../../stores/useToastStore";

export const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const { addToast } = useToastStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    addToast("Password reset link sent to your email!", "success");
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-soft-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-teal-50 text-[#0F766E] flex items-center justify-center mx-auto mb-3">
            <Compass className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold font-display text-slate-900">Reset Password</h1>
          <p className="text-xs text-slate-500">Enter your email and we'll send you recovery instructions.</p>
        </div>

        {sent ? (
          <div className="text-center py-6 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#0F766E] mx-auto" />
            <p className="text-sm font-bold text-slate-800">Check Your Inbox</p>
            <p className="text-xs text-slate-500">We've dispatched recovery credentials to {email}.</p>
            <Link to="/login" className="inline-block mt-4 text-xs font-bold text-[#0F766E] hover:underline">
              Return to Sign In
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              required
              icon={<Mail className="w-4 h-4" />}
              placeholder="jane@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button type="submit" variant="primary" size="lg" className="w-full justify-center font-bold">
              Send Reset Link
            </Button>
            <div className="text-center pt-2">
              <Link to="/login" className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
