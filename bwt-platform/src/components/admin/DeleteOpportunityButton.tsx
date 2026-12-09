"use client";

import { useState } from "react";
import { deleteOpportunity } from "@/lib/actions/admin";

export function DeleteOpportunityButton({ opportunityId }: { opportunityId: string }) {
  const [confirm, setConfirm]   = useState(false);
  const [loading, setLoading]   = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    await deleteOpportunity(opportunityId);
    setLoading(false);
  };

  if (confirm) {
    return (
      <div className="flex gap-1">
        <button
          onClick={handleDelete}
          disabled={loading}
          className="inline-flex items-center h-8 px-2 rounded-md bg-error-50 text-error-700 text-xs font-medium hover:bg-error-100 transition-colors disabled:opacity-50"
        >
          {loading ? "…" : "Oui"}
        </button>
        <button
          onClick={() => setConfirm(false)}
          className="inline-flex items-center h-8 px-2 rounded-md bg-neutral-100 text-charcoal-600 text-xs font-medium hover:bg-neutral-200 transition-colors"
        >
          Non
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setConfirm(true)}
      className="inline-flex items-center h-8 px-3 rounded-md bg-error-50 text-error-700 text-xs font-medium hover:bg-error-100 transition-colors"
    >
      Supprimer
    </button>
  );
}
