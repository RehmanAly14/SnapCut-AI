import Link from "next/link";
import { CheckCircle, Zap, ArrowRight } from "lucide-react";

export default function PaymentSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/3 w-72 h-72 bg-emerald-600/10 rounded-full blur-3xl" />
      </div>
      <div className="relative text-center max-w-md w-full">
        <div className="w-24 h-24 rounded-3xl bg-emerald-500/20 flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_rgba(16,185,129,0.3)]">
          <CheckCircle className="w-12 h-12 text-emerald-400" />
        </div>
        <h1 className="text-4xl font-black text-white mb-4">Payment Successful! 🎉</h1>
        <p className="text-white/60 text-lg mb-2">Your subscription is now active.</p>
        <p className="text-white/40 text-sm mb-8">
          Credits have been added to your account. You can start removing backgrounds right away.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/remove" className="btn-primary inline-flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Start Removing Backgrounds
          </Link>
          <Link href="/dashboard" className="btn-secondary inline-flex items-center gap-2">
            View Dashboard <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
