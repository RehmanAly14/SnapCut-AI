"use client";

import { useState } from "react";
import { Check, Zap } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { initiatePayment, createStripeSession } from "@/lib/webhook";
import PricingCard from "@/components/PricingCard";
import Modal from "@/components/Modal";
import Button from "@/components/Button";
import Toast, { useToast } from "@/components/Toast";

const plans = [
  {
    name: "Free",
    price: 0,
    credits: 3,
    features: [
      "3 image credits/month",
      "Standard quality output",
      "Download as PNG",
      "Email support",
    ],
    cta: "Start Free",
    ctaHref: "/auth/signup",
  },
  {
    name: "Pro",
    price: 1499,
    annualPrice: 999,
    credits: 100,
    features: [
      "100 image credits/month",
      "HD quality output",
      "Priority processing",
      "Processing history dashboard",
      "Email + Chat support",
    ],
    highlighted: true,
    badge: "Most Popular",
    cta: "Go Pro",
  },
  {
    name: "Business",
    price: 3999,
    annualPrice: 2999,
    credits: "unlimited",
    features: [
      "Unlimited credits",
      "4K quality output",
      "Bulk processing",
      "API access (coming soon)",
      "Dedicated account manager",
      "Custom invoicing in PKR",
    ],
    cta: "Get Business",
  },
];

interface PaymentModalProps {
  plan: typeof plans[0];
  annual: boolean;
  onClose: () => void;
}

function PaymentModal({ plan, annual, onClose }: PaymentModalProps) {
  const { user, session } = useAuth();
  const [loading, setLoading] = useState<string | null>(null);
  const { toasts, addToast, removeToast } = useToast();
  const price = annual && plan.annualPrice ? plan.annualPrice : plan.price;

  const handlePay = async (method: "easypaisa" | "jazzcash" | "stripe") => {
    if (!user || !session) {
      window.location.href = "/auth/login";
      return;
    }
    setLoading(method);
    try {
      if (method === "stripe") {
        const res = await createStripeSession({
          userId: user.id,
          planName: plan.name,
          amount: price,
          accessToken: session.access_token,
        });
        if (res.session_url) window.location.href = res.session_url;
      } else {
        const res = await initiatePayment({
          userId: user.id,
          planName: plan.name,
          amount: price,
          paymentMethod: method,
          accessToken: session.access_token,
        });
        if (res.payment_url) window.location.href = res.payment_url;
      }
    } catch (err: unknown) {
      addToast(err instanceof Error ? err.message : "Payment initiation failed", "error");
      setLoading(null);
    }
  };

  return (
    <>
      <div className="space-y-4">
        <div className="card p-4 flex items-center justify-between">
          <div>
            <p className="font-bold text-white">{plan.name} Plan</p>
            <p className="text-white/50 text-sm">PKR {price.toLocaleString()} / month</p>
          </div>
          <span className="badge bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs">
            {plan.credits === "unlimited" ? "Unlimited" : `${plan.credits} credits`}
          </span>
        </div>

        <p className="text-white/60 text-sm font-medium">Choose payment method:</p>

        {/* Easypaisa */}
        <button
          onClick={() => handlePay("easypaisa")}
          disabled={loading !== null}
          className="w-full flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-green-500/30 transition-all text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center shrink-0">
            <span className="text-green-400 font-black text-xs">EP</span>
          </div>
          <div className="flex-1">
            <p className="text-white font-semibold text-sm">Easypaisa</p>
            <p className="text-white/40 text-xs">Pakistan's #1 mobile wallet</p>
          </div>
          {loading === "easypaisa" && <div className="w-4 h-4 border-2 border-green-400 border-t-transparent rounded-full animate-spin" />}
        </button>

        {/* JazzCash */}
        <button
          onClick={() => handlePay("jazzcash")}
          disabled={loading !== null}
          className="w-full flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-red-500/30 transition-all text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center shrink-0">
            <span className="text-red-400 font-black text-xs">JC</span>
          </div>
          <div className="flex-1">
            <p className="text-white font-semibold text-sm">JazzCash</p>
            <p className="text-white/40 text-xs">Pay via Jazz mobile account</p>
          </div>
          {loading === "jazzcash" && <div className="w-4 h-4 border-2 border-red-400 border-t-transparent rounded-full animate-spin" />}
        </button>

        {/* Stripe */}
        <button
          onClick={() => handlePay("stripe")}
          disabled={loading !== null}
          className="w-full flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-blue-500/30 transition-all text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center shrink-0">
            <span className="text-blue-400 font-black text-[10px]">STRIPE</span>
          </div>
          <div className="flex-1">
            <p className="text-white font-semibold text-sm">Credit / Debit Card</p>
            <p className="text-white/40 text-xs">Visa, Mastercard via Stripe (international)</p>
          </div>
          {loading === "stripe" && <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />}
        </button>

        <p className="text-white/30 text-xs text-center">
          🔒 Secure payments. Credits added instantly after confirmation.
        </p>
      </div>
      {toasts.map((t) => (
        <Toast key={t.id} message={t.message} type={t.type} onClose={() => removeToast(t.id)} />
      ))}
    </>
  );
}

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<typeof plans[0] | null>(null);
  const { user } = useAuth();

  const handlePlanCta = (plan: typeof plans[0]) => {
    if (plan.price === 0) {
      window.location.href = user ? "/dashboard" : "/auth/signup";
    } else {
      setSelectedPlan(plan);
    }
  };

  return (
    <div className="min-h-screen py-16 px-4">
      {/* BG effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-5xl font-black text-white mb-4">
            Simple <span className="gradient-text">Pricing</span>
          </h1>
          <p className="text-white/50 text-sm sm:text-lg max-w-xl mx-auto">
            Pay in PKR via Easypaisa, JazzCash, or international cards.
            No hidden fees. Cancel anytime.
          </p>

          {/* Annual toggle */}
          <div className="inline-flex items-center gap-3 mt-8 p-1 rounded-2xl bg-white/5 border border-white/10">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all ${!annual ? "bg-white/10 text-white" : "text-white/40 hover:text-white"}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${annual ? "bg-white/10 text-white" : "text-white/40 hover:text-white"}`}
            >
              Annual
              <span className="badge bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs">Save 33%</span>
            </button>
          </div>
        </div>

        {/* Plans grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <PricingCard
              key={i}
              {...plan}
              annual={annual}
              onCtaClick={() => handlePlanCta(plan)}
            />
          ))}
        </div>

        {/* Comparison notes */}
        <div className="mt-16 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-8">
            All plans include
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "AI-powered background removal",
              "PNG transparent output",
              "Mobile & desktop access",
              "Secure image processing",
              "Cloudinary CDN hosting",
              "PKR billing support",
              "Easypaisa & JazzCash payments",
              "30-day money-back guarantee",
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-3 text-sm text-white/60">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                {f}
              </div>
            ))}
          </div>
        </div>

        {/* FAQ note */}
        <div className="text-center mt-12">
          <p className="text-white/40 text-sm">
            Have questions?{" "}
            <a href="/#faq" className="text-purple-400 hover:text-purple-300 underline">
              Check our FAQ
            </a>{" "}
            or{" "}
            <a href="mailto:support@snapcutai.com" className="text-purple-400 hover:text-purple-300 underline">
              contact support
            </a>
            .
          </p>
        </div>
      </div>

      {/* Payment modal */}
      <Modal
        open={!!selectedPlan}
        onClose={() => setSelectedPlan(null)}
        title={`Pay for ${selectedPlan?.name} Plan`}
      >
        {selectedPlan && (
          <PaymentModal
            plan={selectedPlan}
            annual={annual}
            onClose={() => setSelectedPlan(null)}
          />
        )}
      </Modal>
    </div>
  );
}
