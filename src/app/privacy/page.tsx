import { Shield } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
            <Shield className="w-5 h-5 text-blue-400" />
          </div>
          <h1 className="text-3xl font-black text-white">Privacy Policy</h1>
        </div>
        <p className="text-white/40 text-sm mb-8">Last updated: February 2026</p>

        <div className="space-y-8 text-white/70 leading-relaxed">
          {[
            {
              title: "1. Information We Collect",
              content: "We collect information you provide directly to us, such as when you create an account (email address, password) or upload images for processing. We also collect usage data automatically, including device type, browser, and pages visited.",
            },
            {
              title: "2. How We Use Your Information",
              content: "We use your information to: provide and improve the SnapCut AI service, process images you upload, manage your subscription and credits, send transactional emails, and respond to support requests.",
            },
            {
              title: "3. Image Data",
              content: "Images uploaded by guest users are processed and deleted immediately after download. Images processed by logged-in users are stored in Cloudinary and linked to your account for history purposes. You can delete your images at any time from your dashboard.",
            },
            {
              title: "4. Data Sharing",
              content: "We do not sell your personal data. We share data only with service providers necessary to operate SnapCut AI: Supabase (database), Cloudinary (image storage), Clipdrop (AI processing), Stripe (payments), and Easypaisa/JazzCash (local payments).",
            },
            {
              title: "5. Security",
              content: "We implement industry-standard security measures including HTTPS encryption, secure API key management (keys stored only in n8n, never in the frontend), and Supabase Row Level Security to ensure users can only access their own data.",
            },
            {
              title: "6. Cookies",
              content: "We use essential cookies for authentication session management via Supabase. We do not use advertising or third-party tracking cookies.",
            },
            {
              title: "7. Your Rights",
              content: "You have the right to access, correct, or delete your personal data. To exercise these rights, contact us at privacy@snapcutai.com. We will respond within 30 days.",
            },
            {
              title: "8. Contact",
              content: "For privacy-related questions, email us at privacy@snapcutai.com.",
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
