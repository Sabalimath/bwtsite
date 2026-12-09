import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getCandidatureById } from "@/lib/queries/admin";
import { createClient } from "@/lib/supabase/server";
import { CandidatureStatusBadge } from "@/components/ui/Badge";
import { CandidatureActions } from "@/components/admin/CandidatureActions";
import { formatDate } from "@/lib/utils/date";
import type { Database } from "@/types/database";

type Params = Promise<{ id: string }>;
type CandidatureNoteRow = Database["public"]["Tables"]["candidature_notes"]["Row"];

export const metadata: Metadata = {
  title: "Dossier de candidature — Admin",
  robots: { index: false },
};

const EXPERIENCE_LABELS: Record<string, string> = {
  etudiante:    "Étudiante",
  debutante:    "Débutante",
  intermediaire: "Intermédiaire",
  experte:      "Experte",
};

export default async function CandidatureDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  const candidature = await getCandidatureById(id);
  if (!candidature) notFound();

  // Récupérer les notes
  const supabase = await createClient();
  const { data: notes } = await supabase
    .from("candidature_notes")
    .select("*")
    .eq("candidature_id", id)
    .order("created_at", { ascending: false }) as { data: CandidatureNoteRow[] | null; error: unknown };

  const isProcessed = candidature.status !== "pending" && candidature.status !== "on_hold";

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/candidatures"
            className="text-sm font-medium text-charcoal-400 hover:text-rose-600 transition-colors"
          >
            ← Candidatures
          </Link>
          <span className="text-charcoal-200" aria-hidden="true">/</span>
          <h1 className="font-display text-xl font-bold text-charcoal-900">
            {candidature.first_name} {candidature.last_name}
          </h1>
        </div>
        <CandidatureStatusBadge status={candidature.status} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Données candidature */}
        <div className="lg:col-span-2 space-y-5">
          {/* Informations personnelles */}
          <div className="bg-white border border-neutral-200 rounded-2xl p-6">
            <h2 className="font-display text-sm font-bold text-charcoal-900 uppercase tracking-wider mb-5">
              Informations personnelles
            </h2>
            <dl className="grid sm:grid-cols-2 gap-4 text-sm">
              {[
                { label: "Prénom",  value: candidature.first_name },
                { label: "Nom",     value: candidature.last_name },
                { label: "Email",   value: candidature.email },
                { label: "Pays",    value: candidature.country },
                { label: "Ville",   value: candidature.city ?? "—" },
                { label: "Soumis le", value: formatDate(candidature.created_at) },
              ].map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-xs font-semibold text-charcoal-400 mb-0.5">{label}</dt>
                  <dd className="text-charcoal-800 font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Profil professionnel */}
          <div className="bg-white border border-neutral-200 rounded-2xl p-6">
            <h2 className="font-display text-sm font-bold text-charcoal-900 uppercase tracking-wider mb-5">
              Profil professionnel
            </h2>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-xs font-semibold text-charcoal-400 mb-0.5">Domaine</dt>
                <dd className="text-charcoal-800">{candidature.domain}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-charcoal-400 mb-0.5">Niveau d'expérience</dt>
                <dd className="text-charcoal-800">{EXPERIENCE_LABELS[candidature.experience_level] ?? candidature.experience_level}</dd>
              </div>
              {candidature.linkedin_url && (
                <div>
                  <dt className="text-xs font-semibold text-charcoal-400 mb-0.5">LinkedIn</dt>
                  <dd>
                    <a href={candidature.linkedin_url} target="_blank" rel="noopener noreferrer" className="text-rose-600 hover:text-rose-700 transition-colors">
                      {candidature.linkedin_url}
                    </a>
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-xs font-semibold text-charcoal-400 mb-1">Parcours</dt>
                <dd className="text-charcoal-700 leading-relaxed whitespace-pre-wrap bg-neutral-50 rounded-lg p-4">
                  {candidature.bio}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-charcoal-400 mb-1">Motivation</dt>
                <dd className="text-charcoal-700 leading-relaxed whitespace-pre-wrap bg-neutral-50 rounded-lg p-4">
                  {candidature.motivation}
                </dd>
              </div>
              {candidature.how_found_bwt && (
                <div>
                  <dt className="text-xs font-semibold text-charcoal-400 mb-0.5">Comment a connu BWT</dt>
                  <dd className="text-charcoal-800">{candidature.how_found_bwt}</dd>
                </div>
              )}
            </dl>
          </div>

          {/* Notes internes */}
          <div className="bg-white border border-neutral-200 rounded-2xl p-6">
            <h2 className="font-display text-sm font-bold text-charcoal-900 uppercase tracking-wider mb-5">
              Notes internes
            </h2>
            {notes && notes.length > 0 ? (
              <ul className="space-y-3 mb-5">
                {notes.map((note) => (
                  <li key={note.id} className="bg-neutral-50 rounded-lg p-4">
                    <p className="text-sm text-charcoal-700 leading-relaxed">{note.content}</p>
                    <p className="text-xs text-charcoal-400 mt-1.5">{formatDate(note.created_at)}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-charcoal-400 mb-5">Aucune note pour le moment.</p>
            )}
            <CandidatureActions
              candidatureId={id}
              currentStatus={candidature.status}
              noteOnly
            />
          </div>
        </div>

        {/* Actions */}
        <aside className="space-y-4">
          <div className="bg-white border border-neutral-200 rounded-2xl p-6">
            <h2 className="font-display text-sm font-bold text-charcoal-900 uppercase tracking-wider mb-5">
              Actions
            </h2>
            {isProcessed ? (
              <div className="bg-neutral-50 rounded-xl p-4 text-center">
                <p className="text-sm text-charcoal-400 mb-1">Candidature déjà traitée.</p>
                <CandidatureStatusBadge status={candidature.status} />
                {candidature.processed_at && (
                  <p className="text-xs text-charcoal-400 mt-2">
                    {formatDate(candidature.processed_at)}
                  </p>
                )}
              </div>
            ) : (
              <CandidatureActions
                candidatureId={id}
                currentStatus={candidature.status}
              />
            )}
          </div>

          {/* Infos de traitement */}
          {candidature.processed_at && (
            <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-5">
              <p className="text-xs font-semibold text-charcoal-400 uppercase tracking-wider mb-3">
                Traitement
              </p>
              <dl className="space-y-2 text-sm">
                <div>
                  <dt className="text-xs text-charcoal-400">Date</dt>
                  <dd className="text-charcoal-700 font-medium">{formatDate(candidature.processed_at)}</dd>
                </div>
                {candidature.internal_note && (
                  <div>
                    <dt className="text-xs text-charcoal-400">Note interne</dt>
                    <dd className="text-charcoal-700">{candidature.internal_note}</dd>
                  </div>
                )}
              </dl>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
