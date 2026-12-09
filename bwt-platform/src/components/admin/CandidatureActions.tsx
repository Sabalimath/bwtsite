"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Banner } from "@/components/ui/Banner";
import { processCandidature, addCandidatureNote } from "@/lib/actions/admin";
import type { CandidatureStatus } from "@/types/database";

type CandidatureActionsProps = {
  candidatureId: string;
  currentStatus: CandidatureStatus;
  noteOnly?: boolean;
};

export function CandidatureActions({
  candidatureId,
  currentStatus,
  noteOnly = false,
}: CandidatureActionsProps) {
  const [isLoading, setIsLoading]     = useState<string | null>(null);
  const [message, setMessage]         = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [showReject, setShowReject]   = useState(false);
  const [rejectMsg, setRejectMsg]     = useState("");
  const [noteText, setNoteText]       = useState("");

  const handle = async (action: "approve" | "reject" | "on_hold") => {
    setIsLoading(action);
    setMessage(null);
    const result = await processCandidature(
      candidatureId,
      action,
      action === "reject" && rejectMsg ? { rejectionMessage: rejectMsg } : undefined,
    );
    setMessage({ type: result.success ? "success" : "error", text: result.success ? (result.message ?? "") : result.error });
    setIsLoading(null);
    setShowReject(false);
  };

  const handleNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    setIsLoading("note");
    const result = await addCandidatureNote(candidatureId, noteText);
    setMessage({ type: result.success ? "success" : "error", text: result.success ? (result.message ?? "") : result.error });
    if (result.success) setNoteText("");
    setIsLoading(null);
  };

  return (
    <div className="space-y-4">
      {message && (
        <Banner variant={message.type === "success" ? "success" : "error"}>
          {message.text}
        </Banner>
      )}

      {/* Actions de traitement */}
      {!noteOnly && (
        <div className="space-y-3">
          {currentStatus !== "approved" && (
            <Button
              variant="primary"
              size="md"
              fullWidth
              isLoading={isLoading === "approve"}
              onClick={() => handle("approve")}
            >
              ✓ Valider la candidature
            </Button>
          )}

          {currentStatus !== "on_hold" && (
            <Button
              variant="secondary"
              size="md"
              fullWidth
              isLoading={isLoading === "on_hold"}
              onClick={() => handle("on_hold")}
            >
              ⏸ Mettre en attente
            </Button>
          )}

          {currentStatus !== "rejected" && (
            <>
              {!showReject ? (
                <Button
                  variant="ghost"
                  size="md"
                  fullWidth
                  onClick={() => setShowReject(true)}
                  className="text-error-600 hover:bg-error-50"
                >
                  ✗ Rejeter
                </Button>
              ) : (
                <div className="bg-error-50 border border-error-500/30 rounded-xl p-4 space-y-3">
                  <p className="text-xs font-semibold text-error-700">Message de refus (optionnel)</p>
                  <textarea
                    value={rejectMsg}
                    onChange={(e) => setRejectMsg(e.target.value)}
                    rows={3}
                    placeholder="Message transmis à la candidate (sans motif interne)…"
                    className="w-full px-3 py-2 rounded-md border border-error-500/30 bg-white text-sm text-charcoal-800 resize-none focus:outline-none focus:ring-2 focus:ring-error-500/30"
                  />
                  <div className="flex gap-2">
                    <Button
                      variant="destructive"
                      size="sm"
                      isLoading={isLoading === "reject"}
                      onClick={() => handle("reject")}
                    >
                      Confirmer le rejet
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowReject(false)}
                    >
                      Annuler
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Note interne */}
      <form onSubmit={handleNote} className="space-y-2">
        <label className="text-xs font-semibold text-charcoal-500 block">
          Ajouter une note interne
        </label>
        <textarea
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          rows={3}
          placeholder="Note visible uniquement par l'équipe admin…"
          className="w-full px-3 py-2 rounded-md border border-neutral-200 bg-white text-sm text-charcoal-800 resize-none focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors"
        />
        <Button
          type="submit"
          variant="ghost"
          size="sm"
          isLoading={isLoading === "note"}
          disabled={!noteText.trim()}
        >
          Ajouter la note
        </Button>
      </form>
    </div>
  );
}
