import { Check, Zap } from "lucide-react";
import Link from "next/link";
import clsx from "clsx";

interface PricingCardProps {
  name: string;
  price: number;
  annualPrice?: number;
  credits: number | string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
  annual?: boolean;
  cta?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
}

export default function PricingCard({
  name,
  price,
  annualPrice,
  credits,
  features,
  highlighted = false,
  badge,
  annual = false,
  cta = "Get Started",
  ctaHref = "/auth/signup",
  onCtaClick,
}: PricingCardProps) {
  const displayPrice = annual && annualPrice ? annualPrice : price;
  const savings = annual && annualPrice ? Math.round(((price - annualPrice) / price) * 100) : 0;

  return (
    <div
      className={clsx(
        "relative flex flex-col rounded-2xl p-6 transition-all duration-300",
        highlighted
          ? "bg-gradient-to-br from-blue-600/20 to-purple-600/20 border-2 border-purple-500/50 shadow-glow scale-[1.02]"
          : "card hover:border-purple-500/20 hover:shadow-glow"
      )}
    >
      {/* Badge */}
      {badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="badge bg-gradient-brand text-white px-4 py-1 shadow-glow text-xs font-bold">
            {badge}
          </span>
        </div>
      )}

      {/* Plan name */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-1">
          <Zap
            className={clsx(
              "w-4 h-4",
              highlighted ? "text-purple-400" : "text-white/40"
            )}
          />
          <span className="text-sm font-semibold text-white/60 uppercase tracking-wider">
            {name}
          </span>
        </div>

        {/* Price */}
        <div className="flex items-end gap-1 mt-3">
          <span className="text-white/40 text-xl font-medium">PKR</span>
          <span className="text-4xl font-black text-white">{displayPrice.toLocaleString()}</span>
          <span className="text-white/40 text-sm mb-1">/mo</span>
        </div>
        {annual && savings > 0 && (
          <p className="text-emerald-400 text-xs mt-1">
            Save {savings}% with annual billing
          </p>
        )}
        <p className="text-white/40 text-sm mt-2">
          {typeof credits === "number"
            ? `${credits} image credits/month`
            : "Unlimited credits"}
        </p>
      </div>

      <hr className="border-brand-border mb-4" />

      {/* Features */}
      <ul className="flex-1 space-y-3 mb-6">
        {features.map((f, i) => (
          <li key={i} className="flex items-center gap-3 text-sm text-white/70">
            <Check
              className={clsx(
                "w-4 h-4 shrink-0",
                highlighted ? "text-purple-400" : "text-emerald-400"
              )}
            />
            {f}
          </li>
        ))}
      </ul>

      {/* CTA */}
      {onCtaClick ? (
        <button
          onClick={onCtaClick}
          className={clsx(
            "w-full py-3 rounded-2xl font-semibold text-sm transition-all duration-300",
            highlighted
              ? "btn-primary"
              : "btn-secondary"
          )}
        >
          {cta}
        </button>
      ) : (
        <Link
          href={ctaHref}
          className={clsx(
            "block text-center w-full py-3 rounded-2xl font-semibold text-sm transition-all duration-300",
            highlighted
              ? "btn-primary"
              : "btn-secondary"
          )}
        >
          {cta}
        </Link>
      )}
    </div>
  );
}
