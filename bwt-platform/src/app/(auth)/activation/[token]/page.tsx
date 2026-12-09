import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ActivateAccountForm } from "@/components/forms/ActivateAccountForm";
import type { Database } from "@/types/database";

type ProfileActivationData = Pick<
  Database["public"]["Tables"]["profiles"]["Row"],
  "first_name" | "last_seen_at"
>;

export const metadata: Metadata = {
  title: "Activation de votre compte",
  robots: { index: false },
};

type PageProps = {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

/**
 * Page d'activation du compte — /activation/[token]
 *
 * Supabase gère le token via l'URL (#access_token=...) et les cookies.
 * @supabase/ssr intercepte le fragment et crée automatiquement la session.
 *
 * Cette page vérifie qu'une session valide existe (token non expiré)
 * puis affiche le formulaire de création de mot de passe.
 */
export default async function ActivationPage({ params }: PageProps) {
  // Le token dans l'URL est utilisé par Supabase en client-side
  // mais on vérifie la session serveur pour s'assurer du bon état
  await params; // consommer les params pour éviter l'avertissement Next.js

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Pas de session valide — token expiré ou invalide
  if (!user) {
    return (
      <>
        <div className="mb-6 text-center">
          <div className="w-16 h-16 rounded-full bg-error-50 flex items-center justify-center mx-auto text-2xl mb-4">
            ⏱️
          </div>
          <h1 className="font-display text-2xl font-bold text-charcoal-900 mb-2">
            Lien expiré
          </h1>
          <p className="text-sm text-charcoal-400 leading-relaxed">
            Ce lien d'activation a expiré (validité : 72 heures) ou a déjà été
            utilisé.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-sm text-center text-charcoal-400">
            Si vous avez déjà activé votre compte, connectez-vous directement.
          </p>
          <a
            href="/connexion"
            className="flex items-center justify-center h-11 w-full px-4 rounded-md border border-rose-500 text-rose-600 text-sm font-medium hover:bg-rose-50 transition-colors"
          >
            Se connecter
          </a>
          <p className="text-xs text-center text-charcoal-400">
            Besoin d'un nouveau lien ?{" "}
            <a
              href="/contact"
              className="text-rose-600 hover:text-rose-700 font-medium"
            >
              Contactez l'équipe BWT
            </a>
          </p>
        </div>
      </>
    );
  }

  // Compte déjà activé (a déjà un mot de passe) — redirection
  // On vérifie si le profil a déjà été complété (last_seen_at non null)
  const { data: profile } = await supabase
    .from("profiles")
    .select("first_name, last_seen_at")
    .eq("id", user.id)
    .single() as { data: ProfileActivationData | null; error: unknown };

  if (profile?.last_seen_at) {
    // Compte déjà actif — rediriger vers le tableau de bord
    redirect("/espace-membre/tableau-de-bord");
  }

  const firstName = profile?.first_name ?? "membre";

  return (
    <>
      <div className="mb-6 text-center">
        <h1 className="font-display text-2xl font-bold text-charcoal-900 mb-1">
          Activez votre compte
        </h1>
        <p className="text-sm text-charcoal-400">
          Plus qu'une étape pour rejoindre la communauté BWT
        </p>
      </div>

      <ActivateAccountForm firstName={firstName} />
    </>
  );
}
