"use client";

import { useState, useCallback } from "react";
import { Download, AlertCircle, RefreshCw, CreditCard } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { removeBackground } from "@/lib/webhook";
import ImageDropzone from "@/components/ImageDropzone";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import LoadingOverlay from "@/components/LoadingOverlay";
import Button from "@/components/Button";
import Toast, { useToast } from "@/components/Toast";
import Link from "next/link";

type State = "idle" | "loading" | "done" | "error";

interface Result {
  originalUrl: string;
  processedUrl: string;
 
}

export default function RemovePage() {
  const { user, session, profile, refreshProfile } = useAuth();
  const [state, setState] = useState<State>("idle");
  const [result, setResult] = useState<Result | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const { toasts, addToast, removeToast } = useToast();

  const handleImageSelected = useCallback(
    async (file: File, previewUrl: string) => {
      // Credit check for logged-in users
      if (profile && profile.credits_remaining <= 0) {
        setErrorMessage(
          "You've used all your credits. Please upgrade your plan to continue."
        );
        setState("error");
        return;
      }

      setState("loading");
      setResult(null);
      setErrorMessage("");

      try {
        const userId = user?.id ?? "guest";
        const accessToken = session?.access_token ?? "";
        const response = await removeBackground(file, userId, accessToken);

        if (!response.success || !response.processed_url) {
          throw new Error(response.error ?? "Processing failed: No image returned");
        }

        setResult({
          originalUrl: previewUrl,
          processedUrl: response.processed_url,
         
        });

        setState("done");
        await refreshProfile();
        addToast("Background removed successfully! ✨", "success");
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : "An unexpected error occurred";
        setErrorMessage(message);
        setState("error");
        addToast(message, "error");
      }
    },
    [user, session, profile, addToast, refreshProfile]
  );

  const handleDownload = async () => {
    if (!result?.processedUrl) return;
    try {
      const response = await fetch(result.processedUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `snapcut-ai-${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      addToast("Image downloaded successfully!", "success");
    } catch {
      addToast("Download failed. Please try right-clicking the image.", "error");
    }
  };

  const handleReset = () => {
    setState("idle");
    setResult(null);
    setErrorMessage("");
  };

  return (
    <div className="min-h-screen py-12 px-4">
      {state === "loading" && (
        <LoadingOverlay message="Removing background…" />
      )}

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Remove <span className="gradient-text">Background</span>
          </h1>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Upload your image and our AI removes the background in seconds.
          </p>

          {/* Credit display */}
          {profile && (
            <div className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm">
              <CreditCard className="w-4 h-4 text-purple-400" />
              <span className="text-white/60">Credits remaining:</span>
              <span
                className={`font-bold ${
                  profile.credits_remaining > 5
                    ? "text-emerald-400"
                    : profile.credits_remaining > 0
                    ? "text-yellow-400"
                    : "text-red-400"
                }`}
              >
                {profile.credits_remaining}
              </span>
            </div>
          )}

          {!user && (
            <div className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm ml-3">
              Guest mode — results not saved
            </div>
          )}
        </div>

        {/* Upload section */}
        {state === "idle" && (
          <div className="animate-fade-in">
            <ImageDropzone onImageSelected={handleImageSelected} />
          </div>
        )}

        {/* Result section */}
        {state === "done" && result && (
          <div className="animate-slide-up space-y-6">
            {/* Before/After Slider */}
            <div className="card p-2">
              <BeforeAfterSlider
                beforeSrc={result.originalUrl}
                afterSrc={result.processedUrl}
              />
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleDownload}
              >
                <Download className="w-5 h-5" />
                Download PNG
              </Button>
              <Button
                variant="secondary"
                size="lg"
                fullWidth
                onClick={handleReset}
              >
                <RefreshCw className="w-5 h-5" />
                Process Another
              </Button>
            </div>

            {/* Login nudge */}
            {!user && (
              <div className="card p-4 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center shrink-0">
                  <CreditCard className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">
                    Save your result & get more credits
                  </p>
                  <p className="text-white/50 text-xs mt-1">
                    Create a free account to save your processed images, access
                    more credits, and view your history.
                  </p>
                  <Link
                    href="/auth/signup"
                    className="inline-flex items-center gap-1 text-purple-400 text-xs mt-2 hover:text-purple-300 transition-colors"
                  >
                    Create free account →
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Error section */}
        {state === "error" && (
          <div className="animate-fade-in space-y-4">
            <div className="card p-8 flex flex-col items-center gap-4 text-center">
              <div className="w-16 h-16 rounded-2xl bg-red-500/20 flex items-center justify-center">
                <AlertCircle className="w-8 h-8 text-red-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Something went wrong
                </h3>
                <p className="text-white/60 text-sm max-w-sm">{errorMessage}</p>
              </div>

              {errorMessage.includes("credits") ? (
                <Link href="/pricing" className="btn-primary">
                  Upgrade Your Plan
                </Link>
              ) : (
                <Button variant="secondary" onClick={handleReset}>
                  <RefreshCw className="w-4 h-4" />
                  Try Again
                </Button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Toasts */}
      {toasts.map((t) => (
        <Toast
          key={t.id}
          message={t.message}
          type={t.type}
          onClose={() => removeToast(t.id)}
        />
      ))}
    </div>
  );
}
