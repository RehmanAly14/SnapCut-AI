import { FileText } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
            <FileText className="w-5 h-5 text-purple-400" />
          </div>
          <h1 className="text-3xl font-black text-white">Terms of Service</h1>
        </div>
        <p className="text-white/40 text-sm mb-8">Last updated: February 2026</p>

        <div className="space-y-8 text-white/70 leading-relaxed">
          {[
            {
              title: "1. Acceptance of Terms",
              content: "By accessing and using SnapCut AI, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you may not use our service.",
            },
            {
              title: "2. Description of Service",
              content: "SnapCut AI provides AI-powered image background removal. We process images via the Clipdrop API, store results on Cloudinary, and manage subscriptions via Supabase.",
            },
            {
              title: "3. User Accounts",
              content: "You are responsible for maintaining the confidentiality of your account credentials. You must be at least 13 years old to create an account. You are responsible for all activity that occurs under your account.",
            },
            {
              title: "4. Acceptable Use",
              content: "You agree not to: upload images containing illegal content, attempt to reverse-engineer the AI processing, abuse the free tier (e.g., creating multiple accounts for extra free credits), or use the service for bulk commercial operations beyond your plan limits.",
            },
            {
              title: "5. Subscription & Credits",
              content: "Credits are allocated monthly based on your plan. Unused credits do not roll over. Subscriptions renew automatically unless cancelled. Refund requests may be considered within 30 days if no credits have been used.",
            },
            {
              title: "6. Payments",
              content: "Payments are processed via Easypaisa, JazzCash, or Stripe. All prices are in Pakistani Rupees (PKR) unless stated otherwise. We reserve the right to change pricing with 30 days notice.",
            },
            {
              title: "7. Intellectual Property",
              content: "You retain ownership of all images you upload and the processed results. SnapCut AI does not claim any rights to your images. You grant us a limited license to process your images solely to provide the service.",
            },
            {
              title: "8. Limitation of Liability",
              content: "SnapCut AI is provided 'as is'. We do not guarantee 100% accuracy of AI processing. We are not liable for any indirect, incidental, or consequential damages arising from the use of our service.",
            },
            {
              title: "9. Termination",
              content: "We reserve the right to suspend or terminate accounts that violate these terms. You may cancel your subscription at any time from your dashboard.",
            },
            {
              title: "10. Contact",
              content: "For questions about these terms, email us at legal@snapcutai.com.",
            },
          ].map((section, i) => (
            <div key={i}>
              <h2 className="text-xl font-bold text-white mb-3">{section.title}</h2>
              <p>{section.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
