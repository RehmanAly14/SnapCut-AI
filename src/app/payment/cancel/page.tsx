import Link from "next/link";
import { XCircle, ArrowLeft, RefreshCw } from "lucide-react";

export default function PaymentCancelPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/3 w-72 h-72 bg-red-600/10 rounded-full blur-3xl" />
      </div>
      <div className="relative text-center max-w-md w-full">
        <div className="w-24 h-24 rounded-3xl bg-red-500/20 flex items-center justify-center mx-auto mb-8">
          <XCircle className="w-12 h-12 text-red-400" />
        </div>
        <h1 className="text-4xl font-black text-white mb-4">Payment Cancelled</h1>
        <p className="text-white/60 text-lg mb-2">No charges were made.</p>
        <p className="text-white/40 text-sm mb-8">
          Your payment was cancelled or failed. You can try again anytime.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/pricing" className="btn-primary inline-flex items-center gap-2">
            <RefreshCw className="w-4 h-4" />
            Try Again
          </Link>
          <Link href="/" className="btn-secondary inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
