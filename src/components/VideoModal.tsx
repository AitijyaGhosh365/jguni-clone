"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

export default function VideoModal({
  youtubeId,
  onClose,
}: {
  youtubeId: string | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!youtubeId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [youtubeId, onClose]);

  if (!youtubeId) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] grid place-items-center bg-ink/80 backdrop-blur-md animate-fade-in p-4 sm:p-8"
    >
      <button
        onClick={onClose}
        aria-label="Close video"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 grid h-11 w-11 place-items-center rounded-full bg-bone text-ink hover:bg-saffron transition-colors"
      >
        <X className="h-5 w-5" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl aspect-video rounded-2xl overflow-hidden shadow-2xl bg-black"
      >
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title="JG University video"
          frameBorder={0}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
    </div>
  );
}
