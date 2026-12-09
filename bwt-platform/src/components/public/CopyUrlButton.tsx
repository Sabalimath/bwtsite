"use client";

import { useState } from "react";

export function CopyUrlButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencieux
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-2 h-10 px-4 rounded-md border border-neutral-200 bg-white text-sm font-medium text-charcoal-600 hover:border-neutral-300 hover:text-charcoal-900 transition-colors"
      aria-label="Copier le lien du profil"
    >
      {copied ? (
        <>
          <span aria-hidden="true">✓</span>
          Copié !
        </>
      ) : (
        <>
          <span aria-hidden="true">⎘</span>
          Partager
        </>
      )}
    </button>
  );
}
