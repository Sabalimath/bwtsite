"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Banner } from "@/components/ui/Banner";
import { updateMemberStatus, updateMemberRole } from "@/lib/actions/admin";
import type { UserRole } from "@/types/database";

type MemberAdminActionsProps = {
  memberId: string;
  currentRole: UserRole;
  isActive: boolean;
  roleOptions: { value: string; label: string }[];
};

export function MemberAdminActions({
  memberId,
  currentRole,
  isActive,
  roleOptions,
}: MemberAdminActionsProps) {
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const [message, setMessage]     = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [selectedRole, setSelectedRole] = useState(currentRole);
  const [showDeactivateConfirm, setShowDeactivateConfirm] = useState(false);

  const handleStatus = async (activate: boolean) => {
    setIsLoading("status");
    setMessage(null);
    const result = await updateMemberStatus(memberId, activate);
    setMessage({ type: result.success ? "success" : "error", text: result.success ? (result.message ?? "") : result.error });
    setIsLoading(null);
    setShowDeactivateConfirm(false);
  };

  const handleRole = async () => {
    if (selectedRole === currentRole) return;
    setIsLoading("role");
    setMessage(null);
    const result = await updateMemberRole(memberId, selectedRole as UserRole);
    setMessage({ type: result.success ? "success" : "error", text: result.success ? (result.message ?? "") : result.error });
    setIsLoading(null);
  };

  return (
    <div className="space-y-6">
      {message && (
        <Banner variant={message.type === "success" ? "success" : "error"}>
          {message.text}
        </Banner>
      )}

      {/* Changer le rôle */}
      <div className="space-y-3">
        <p className="text-xs font-semibold text-charcoal-500 uppercase tracking-wider">Rôle</p>
        <select
          value={selectedRole}
          onChange={(e) => setSelectedRole(e.target.value as UserRole)}
          className="h-10 w-full px-3 rounded-lg border border-neutral-200 bg-white text-sm text-charcoal-800 appearance-none focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors"
        >
          {roleOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <Button
          variant="secondary"
          size="sm"
          fullWidth
          isLoading={isLoading === "role"}
          disabled={selectedRole === currentRole}
          onClick={handleRole}
        >
          Mettre à jour le rôle
        </Button>
      </div>

      <div className="border-t border-neutral-100" />

      {/* Activer / Désactiver */}
      <div className="space-y-3">
        <p className="text-xs font-semibold text-charcoal-500 uppercase tracking-wider">Statut du compte</p>

        {isActive ? (
          <>
            {!showDeactivateConfirm ? (
              <Button
                variant="ghost"
                size="sm"
                fullWidth
                className="text-error-600 hover:bg-error-50"
                onClick={() => setShowDeactivateConfirm(true)}
              >
                Désactiver le compte
              </Button>
            ) : (
              <div className="bg-error-50 border border-error-500/30 rounded-xl p-4 space-y-3">
                <p className="text-xs text-error-700 font-semibold">Confirmer la désactivation ?</p>
                <div className="flex gap-2">
                  <Button
                    variant="destructive"
                    size="sm"
                    isLoading={isLoading === "status"}
                    onClick={() => handleStatus(false)}
                  >
                    Confirmer
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setShowDeactivateConfirm(false)}>
                    Annuler
                  </Button>
                </div>
              </div>
            )}
          </>
        ) : (
          <Button
            variant="primary"
            size="sm"
            fullWidth
            isLoading={isLoading === "status"}
            onClick={() => handleStatus(true)}
          >
            Réactiver le compte
          </Button>
        )}
      </div>
    </div>
  );
}
