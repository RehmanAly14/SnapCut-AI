"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, ImageIcon, AlertCircle } from "lucide-react";
import clsx from "clsx";

const MAX_SIZE_MB = 10;
const ACCEPTED_TYPES = {
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
  "image/webp": [".webp"],
};

interface ImageDropzoneProps {
  onImageSelected: (file: File, previewUrl: string) => void;
}

export default function ImageDropzone({ onImageSelected }: ImageDropzoneProps) {
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: unknown[]) => {
      setError(null);

      if (rejectedFiles && (rejectedFiles as []).length > 0) {
        const rej = (rejectedFiles as { errors: { code: string }[] }[])[0];
        if (rej.errors[0].code === "file-too-large") {
          setError(`File is too large. Max size is ${MAX_SIZE_MB}MB.`);
        } else if (rej.errors[0].code === "file-invalid-type") {
          setError("Invalid file type. Please upload JPG, PNG, or WEBP.");
        } else {
          setError("File rejected. Please try another image.");
        }
        return;
      }

      const file = acceptedFiles[0];
      if (file) {
        const url = URL.createObjectURL(file);
        onImageSelected(file, url);
      }
    },
    [onImageSelected]
  );

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: ACCEPTED_TYPES,
    maxSize: MAX_SIZE_MB * 1024 * 1024,
    maxFiles: 1,
    multiple: false,
  });

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        className={clsx(
          "relative flex flex-col items-center justify-center gap-5 p-12 rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-300 group",
          isDragActive && !isDragReject
            ? "border-purple-500 bg-purple-500/10 scale-[1.01]"
            : isDragReject
            ? "border-red-500 bg-red-500/10"
            : "border-white/10 hover:border-purple-500/50 hover:bg-white/5 bg-white/[0.02]"
        )}
      >
        <input {...getInputProps()} />

        {/* Animated background glow when dragging */}
        {isDragActive && (
          <div className="absolute inset-0 rounded-2xl bg-purple-500/5 animate-pulse-slow" />
        )}

        {/* Icon */}
        <div
          className={clsx(
            "w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-300",
            isDragActive && !isDragReject
              ? "bg-purple-500/20 shadow-glow scale-110"
              : "bg-white/5 group-hover:bg-white/10 group-hover:scale-105"
          )}
        >
          {isDragActive ? (
            <ImageIcon className="w-10 h-10 text-purple-400 animate-bounce" />
          ) : (
            <Upload className="w-10 h-10 text-white/40 group-hover:text-purple-400 transition-colors" />
          )}
        </div>

        {/* Text */}
        <div className="text-center z-10">
          <p className="font-semibold text-white text-lg">
            {isDragActive
              ? isDragReject
                ? "Invalid file type!"
                : "Drop it!"
              : "Drag & drop your image here"}
          </p>
          <p className="text-white/40 text-sm mt-2">
            or{" "}
            <span className="text-purple-400 underline underline-offset-2">
              click to browse
            </span>
          </p>
          <p className="text-white/30 text-xs mt-3">
            Supports JPG, PNG, WEBP • Max {MAX_SIZE_MB}MB
          </p>
        </div>
      </div>

      {/* Error message */}
      {error && (
        <div className="mt-3 flex items-center gap-2 text-red-400 text-sm px-1">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
