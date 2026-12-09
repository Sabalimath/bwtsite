import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { getPendingCandidatureCount } from "@/lib/queries/admin";
import type { Database } from "@/types/database";

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();

  if (!session) redirect("/connexion");

  // Vérification du rôle admin
  const { data: profile } = await supabase
    .from("profiles")
    .select("role, is_active")
    .eq("id", session.user.id)
    .single() as { data: Pick<ProfileRow, "role" | "is_active"> | null; error: unknown };

  if (!profile?.is_active || !["moderator", "super_admin"].includes(profile.role)) {
    redirect("/espace-membre/tableau-de-bord");
  }

  const pendingCandidatures = await getPendingCandidatureCount();

  return (
    <div className="min-h-screen bg-neutral-100 flex">
      {/* Sidebar fixe */}
      <div className="hidden lg:flex flex-shrink-0 sticky top-0 h-screen">
        <AdminSidebar pendingCandidatures={pendingCandidatures} />
      </div>

      {/* Contenu */}
      <main className="flex-1 min-w-0 overflow-auto">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
