"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Zap,
  Upload,
  Sparkles,
  Download,
  Star,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Check,
  Shield,
  Clock,
  Globe,
} from "lucide-react";
import PricingCard from "@/components/PricingCard";

// ---- DATA ----
const steps = [
  {
    icon: <Upload className="w-7 h-7" />,
    title: "Upload Your Image",
    desc: "Drag & drop or click to upload any JPG, PNG, or WEBP file up to 10MB.",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: <Sparkles className="w-7 h-7" />,
    title: "AI Removes Background",
    desc: "Our AI engine powered by Clipdrop processes your image in seconds with pixel-perfect accuracy.",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: <Download className="w-7 h-7" />,
    title: "Download & Use",
    desc: "Preview the before/after result and download your transparent PNG instantly.",
    color: "from-pink-500 to-pink-600",
  },
];

const features = [
  { icon: <Zap className="w-5 h-5" />, title: "Instant Processing", desc: "Results in under 5 seconds" },
  { icon: <Shield className="w-5 h-5" />, title: "Privacy First", desc: "Images deleted after processing" },
  { icon: <Clock className="w-5 h-5" />, title: "24/7 Available", desc: "Process anytime, anywhere" },
  { icon: <Globe className="w-5 h-5" />, title: "Pakistan Optimized", desc: "Local payment methods supported" },
];

const plans = [
  {
    name: "Free",
    price: 0,
    credits: 3,
    features: ["3 image credits/month", "Standard quality", "Download PNG", "Email support"],
    cta: "Start Free",
  },
  {
    name: "Pro",
    price: 1499,
    annualPrice: 999,
    credits: 100,
    features: ["100 image credits/month", "HD quality output", "Priority processing", "Dashboard history", "Email + Chat support"],
    highlighted: true,
    badge: "Most Popular",
    cta: "Go Pro",
  },
  {
    name: "Business",
    price: 3999,
    annualPrice: 2999,
    credits: "unlimited",
    features: ["Unlimited credits", "4K quality output", "Bulk processing", "API access", "Dedicated support", "Custom invoicing"],
    cta: "Contact Us",
  },
];

const testimonials = [
  {
    name: "Ahmed Raza",
    role: "E-commerce Owner",
    text: "SnapCut AI saved me hours of manual work. My product photos look 10x better now!",
    rating: 5,
  },
  {
    name: "Fatima Khan",
    role: "Freelance Designer",
    text: "The AI accuracy is incredible — better than what I was doing manually in Photoshop.",
    rating: 5,
  },
  {
    name: "Usman Ali",
    role: "Social Media Manager",
    text: "Perfect for creating content fast. The Easypaisa payment option made it super easy to subscribe.",
    rating: 5,
  },
];

const faqs = [
  {
    q: "What image formats are supported?",
    a: "SnapCut AI supports JPG, PNG, and WEBP files up to 10MB in size.",
  },
  {
    q: "How many credits do I get for free?",
    a: "The free plan includes 3 image credits per month, no credit card required.",
  },
  {
    q: "Which payment methods are accepted?",
    a: "We accept Easypaisa, JazzCash, and international credit/debit cards via Stripe.",
  },
  {
    q: "Are my images stored permanently?",
    a: "For guest users, processed images are deleted after download. Logged-in users can access their history on the dashboard.",
  },
  {
    q: "Can I upgrade or downgrade my plan?",
    a: "Yes, you can change your plan at any time from your dashboard. Changes take effect on the next billing cycle.",
  },
];

// ---- COMPONENT ----
export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="relative overflow-hidden px-4 py-16 sm:py-20 text-center">
        {/* Background orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute -top-20 right-0 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl animate-pulse-slow [animation-delay:1s]" />
          <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-pink-600/10 rounded-full blur-3xl animate-pulse-slow [animation-delay:2s]" />
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            Powered by Clipdrop AI
          </div>

          <h1 className="text-5xl sm:text-7xl font-black text-white mb-6 animate-slide-up leading-tight">
            Remove Backgrounds
            <br />
            <span className="gradient-text">In One Click</span>
          </h1>

          <p className="text-sm sm:text-lg text-zinc-400 max-w-2xl mx-auto mb-10 animate-fade-in">
            Upload any image and our AI instantly removes the background with pixel-perfect precision.
            No design skills needed. No credit card required to try.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up">
            <Link href="/remove" className="btn-primary px-8 py-4 text-lg sm:text-base text-sm gap-3">
              
              Remove Background Free
            </Link>
            <Link href="/pricing" className="btn-secondary px-8 py-4 text-lg sm:text-base text-sm gap-3">
              View Pricing
            </Link>
          </div>

          <p className="text-white/30 text-sm mt-6">
            5 free credits • No credit card required • Results in seconds
          </p>

          {/* Demo preview card */}
          <div className="mt-16 relative max-w-2xl mx-auto">
            <div className="card p-2 shadow-glow">
              <div className="aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-brand-card to-brand-dark flex items-center justify-center relative">
                {/* Checkered background pattern simulating transparency */}
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "repeating-conic-gradient(#ffffff10 0% 25%, transparent 0% 50%)",
                    backgroundSize: "20px 20px",
                  }}
                />
                <div className="relative z-10 text-center p-8">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 mx-auto mb-4 shadow-glow flex items-center justify-center">
                    <Sparkles className="w-10 h-10 text-white" />
                  </div>
                  <p className="text-white/60 text-sm">Your processed image appears here</p>
                  <p className="text-white/30 text-xs mt-1">with transparent background ✨</p>
                </div>
              </div>
            </div>
            {/* Floating badges */}
            <div className="absolute -top-3 -left-3 badge bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-semibold shadow-card px-3 py-1.5">
              ✓ Background Removed
            </div>
            <div className="absolute -bottom-3 -right-3 badge bg-blue-500/20 border border-blue-500/30 text-blue-400 text-xs font-semibold shadow-card px-3 py-1.5">
              ⚡ 3.2 seconds
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 px-4 bg-brand-dark/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black text-white mb-4">
              How It <span className="gradient-text">Works</span>
            </h2>
            <p className="text-white/50 text-lg max-w-xl mx-auto">
              Three simple steps to remove any background from any image.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((step, i) => (
              <div key={i} className="card-hover p-6 text-center group">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} mx-auto mb-5 flex items-center justify-center text-white shadow-glow group-hover:scale-110 transition-transform duration-300`}
                >
                  {step.icon}
                </div>
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 text-sm font-bold mx-auto mb-3">
                  {i + 1}
                </div>
                <h3 className="font-bold text-white text-lg mb-2">{step.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/remove" className="btn-primary inline-flex items-center gap-2">
              Try It Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
{/* FEATURES */}
<section className="py-20 px-4">
  <div className="max-w-6xl mx-auto">
    
    <div className="text-center mb-14">
      <h2 className="text-4xl font-black text-white mb-4">
        Why <span className="gradient-text">SnapCut AI?</span>
      </h2>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {features.map((f, i) => (
        <div
          key={i}
          className="card-hover px-6 py-10 text-center flex flex-col items-center"
        >
          {/* ICON */}
          <div className="w-12 h-12 rounded-xl bg-gradient-brand flex items-center justify-center text-white mb-5 shadow-glow-blue">
            {f.icon}
          </div>

          {/* TITLE */}
          <h3 className="font-bold text-white mb-2">
            {f.title}
          </h3>

          {/* DESC */}
          <p className="text-white/50 text-sm leading-relaxed">
            {f.desc}
          </p>
        </div>
      ))}
    </div>

  </div>
</section>

      

      {/* TESTIMONIALS */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black text-white mb-4">
              What Our <span className="gradient-text">Users Say</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="card-hover p-6">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-5">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-brand flex items-center justify-center text-white text-sm font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{t.name}</p>
                    <p className="text-white/40 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-brand-dark/50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black text-white mb-4">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="card overflow-hidden">
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-white/5 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-white pr-4">{faq.q}</span>
                  {openFaq === i ? (
                    <ChevronUp className="w-4 h-4 text-purple-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-white/40 shrink-0" />
                  )}
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 text-white/60 text-sm leading-relaxed border-t border-brand-border pt-4 animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="relative rounded-3xl p-12 overflow-hidden bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-purple-500/20">
            <div className="absolute inset-0 bg-gradient-brand opacity-5 pointer-events-none" />
            <Zap className="w-12 h-12 text-purple-400 mx-auto mb-6" />
            <h2 className="text-4xl font-black text-white mb-4">
              Ready to <span className="gradient-text">Get Started?</span>
            </h2>
            <p className="text-white/60 text-lg mb-8 max-w-xl mx-auto">
              Join thousands of creators and businesses using SnapCut AI to create stunning visuals.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/remove" className="btn-primary inline-flex items-center gap-2">
              Try It Now <ArrowRight className="w-4 h-4" />
            </Link>
              <Link href="/pricing" className="btn-secondary inline-flex items-center gap-2">
                View Pricing
              </Link>
            </div>
            <div className="flex items-center justify-center gap-6 mt-8 text-white/40 text-xs">
              <span className="flex items-center gap-1.5"><Check className="w-3 h-3" /> No credit card needed</span>
              <span className="flex items-center gap-1.5"><Check className="w-3 h-3" /> 3 free credits</span>
              <span className="flex items-center gap-1.5"><Check className="w-3 h-3" /> Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
