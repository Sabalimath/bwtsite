import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AccountSettingsForm } from "@/components/membre/AccountSettingsForm";

export const metadata: Metadata = {
  title: "Informations de connexion",
  robots: { index: false },
};

export default async function ParametresComptePage() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) redirect("/connexion");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">
          Informations de connexion
        </h1>
        <p className="text-sm text-charcoal-400 mt-1">
          Modifiez votre email et votre mot de passe.
        </p>
      </div>

      <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8">
        <AccountSettingsForm currentEmail={session.user.email ?? ""} />
      </div>
    </div>
  );
}
