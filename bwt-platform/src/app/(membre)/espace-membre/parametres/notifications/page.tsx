import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { NotificationsForm } from "@/components/membre/NotificationsForm";
import type { Database } from "@/types/database";

export const metadata: Metadata = {
  title: "Notifications",
  robots: { index: false },
};

type NotifPrefs = Database["public"]["Tables"]["notification_preferences"]["Row"];

const DEFAULT_PREFS: NotifPrefs = {
  profile_id:               "",
  updated_at:               "",
  notify_new_opportunities: true,
  notify_new_events:        true,
  notify_bwt_news:          true,
  notify_saved_deadlines:   true,
};

export default async function ParametresNotificationsPage() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) redirect("/connexion");

  const { data: prefs } = await supabase
    .from("notification_preferences")
    .select("*")
    .eq("profile_id", session.user.id)
    .single() as { data: NotifPrefs | null; error: unknown };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">
          Notifications
        </h1>
        <p className="text-sm text-charcoal-400 mt-1">
          Choisissez les emails que vous souhaitez recevoir de BWT.
        </p>
      </div>

      <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8">
        <NotificationsForm prefs={prefs ?? DEFAULT_PREFS} />
      </div>
    </div>
  );
}
