"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Zap,
  CreditCard,
  Image as ImageIcon,
  ArrowRight,
  Crown,
  Clock,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { createClient } from "@/lib/supabase";
import { ImageRecord } from "@/types";

export default function DashboardPage() {
  const { user, profile, loading, supabase } = useAuth();
  const router = useRouter();
  const fetchInProgress = useRef(false);
 
  const [images, setImages] = useState<ImageRecord[]>([]);
  const [imagesLoading, setImagesLoading] = useState(true);
  
  console.log("DEBUG: Dashboard state - user:", !!user, "profile:", !!profile, "images count:", images.length);

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace("/auth/login");
    }
  }, [loading, user, router]);

  useEffect(() => {
    if (!user?.id) return;
    const fetchImages = async () => {
      // Use AbortController for advanced cleanup
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

      try {
        console.log("DEBUG: [START] fetchImages for user:", user.id);
        
        setImagesLoading(true);

        console.log("DEBUG: [QUERY] Calling supabase.from('images').select('*')...");
        
        const { data, error } = await supabase
          .from("images")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false })
          .limit(12)
          .abortSignal(controller.signal);

        if (error) {
          if (error.message === "Fetch is aborted") {
            console.warn("DEBUG: [TIMEOUT] Image fetch timed out after 10s");
          } else {
            console.error("DEBUG: [ERROR] Supabase error fetching images:", error);
          }
          setImages([]);
        } else {
          console.log("DEBUG: [SUCCESS] Fetched images count:", data?.length || 0);
          setImages(data || []);
        }
      } catch (err: any) {
        if (err.name === "AbortError") {
          console.warn("DEBUG: [TIMEOUT] Fetch aborted");
        } else {
          console.error("DEBUG: [CATCH] Unexpected error in fetchImages:", err);
        }
        setImages([]);
      } finally {
        clearTimeout(timeoutId);
        setImagesLoading(false);
        
        console.log("DEBUG: [END] fetchImages completed.");
      }
    };

    fetchImages();
  }, [user?.id, supabase]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Safety check for profile after auth loading is done
  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white/50 animate-pulse">Loading profile...</div>
      </div>
    );
  }

  const planColors: Record<string, string> = {
    free: "text-white/50 bg-white/5 border-white/10",
    pro: "text-purple-300 bg-purple-500/10 border-purple-500/30",
    business: "text-blue-300 bg-blue-500/10 border-blue-500/30",
  };

  const planIcons: Record<string, React.ReactNode> = {
    free: <Zap className="w-3.5 h-3.5" />,
    pro: <Crown className="w-3.5 h-3.5" />,
    business: <Crown className="w-3.5 h-3.5 fill-current" />,
  };

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-white">Dashboard</h1>
            <p className="text-white/50 text-sm mt-1">
              {user?.email}
            </p>
          </div>
          <Link href="/remove" className="btn-primary inline-flex justify-center items-center gap-2">
            <Zap className="w-4 h-4" />
            Remove Background
          </Link>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {/* Credits */}
          <div className="card p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center shrink-0">
              <CreditCard className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wider font-medium">Credits Remaining</p>
              <p className={`text-3xl font-black mt-1 ${
                profile.credits_remaining > 10
                  ? "text-emerald-400"
                  : profile.credits_remaining > 2
                  ? "text-yellow-400"
                  : "text-red-400"
              }`}>
                {profile.credits_remaining}
              </p>
            </div>
          </div>

          {/* Subscription */}
          <div className="card p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center shrink-0">
              <Crown className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wider font-medium">Plan</p>
              <div className="mt-1">
                <span className={`badge border text-xs font-bold px-3 py-1 ${planColors[profile.subscription_type]}`}>
                  <span className="flex items-center gap-1.5">
                    {planIcons[profile.subscription_type]}
                    {profile.subscription_type.toUpperCase()}
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Images processed */}
          <div className="card p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center shrink-0">
              <ImageIcon className="w-6 h-6 text-pink-400" />
            </div>
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wider font-medium">Images Processed</p>
              <p className="text-3xl font-black text-white mt-1">{images.length}</p>
            </div>
          </div>
        </div>

        {/* Upgrade banner (for free users) */}
        {profile.subscription_type === "free" && (
          <div className="relative rounded-2xl p-5 overflow-hidden bg-gradient-to-r from-blue-600/15 to-purple-600/15 border border-purple-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="font-bold text-white">Unlock unlimited processing</p>
              <p className="text-white/50 text-sm mt-1">
                Upgrade to Pro for 100 credits/month at just PKR 1,499.
              </p>
            </div>
            <Link href="/pricing" className="btn-primary shrink-0 inline-flex items-center gap-2 text-sm py-2">
              Upgrade Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* Image history */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-white">Processing History</h2>
          </div>

          {imagesLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="aspect-square rounded-xl bg-white/5 animate-pulse" />
              ))}
            </div>
          ) : images.length === 0 ? (
            <div className="card p-12 text-center">
              <ImageIcon className="w-12 h-12 text-white/20 mx-auto mb-4" />
              <p className="text-white/50 font-medium">No images yet</p>
              <p className="text-white/30 text-sm mt-1 mb-5">Process your first image to see it here</p>
              <Link href="/remove" className="btn-primary inline-flex items-center gap-2 text-sm">
                <Zap className="w-4 h-4" />
                Remove Background
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {images.map((img) => (
                <div key={img.id} className="group relative aspect-square rounded-xl overflow-hidden card">
                  {/* Checkered BG for transparency */}
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "repeating-conic-gradient(#ffffff10 0% 25%, transparent 0% 50%)", backgroundSize: "10px 10px" }} />
                  <Image
                    src={img.processed_url}
                    alt="Processed image"
                    fill
                    className="object-contain"
                    unoptimized
                    priority
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <a
                      href={img.processed_url}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-white/20 hover:bg-white/30 transition-colors"
                      title="Download"
                    >
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    </a>
                  </div>
                  {/* Timestamp */}
                  <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex items-center gap-1 text-white/60 text-xs">
                      <Clock className="w-3 h-3" />
                      {new Date(img.created_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
