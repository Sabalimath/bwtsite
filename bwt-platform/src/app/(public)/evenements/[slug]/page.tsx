import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

import { getEventBySlug } from "@/lib/queries/events";
import { CopyUrlButton } from "@/components/public/CopyUrlButton";
import { Button } from "@/components/ui/Button";
import { formatDate, formatDateTime } from "@/lib/utils/date";

type Params = Promise<{ slug: string }>;

const EVENT_TYPE_BADGE: Record<string, { label: string; className: string }> = {
  en_ligne:   { label: "En ligne",   className: "bg-[#E0F2FE] text-[#0369A1]" },
  presentiel: { label: "Présentiel", className: "bg-[#ECFDF5] text-[#065F46]" },
  hybride:    { label: "Hybride",    className: "bg-[#EDE9FE] text-[#5B21B6]" },
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug, false);
  if (!event) return { title: "Événement introuvable" };
  return {
    title: event.title,
    description: event.description.slice(0, 160),
  };
}

export default async function EvenementDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const event = await getEventBySlug(slug, false);

  if (!event) notFound();

  const typeBadge   = EVENT_TYPE_BADGE[event.type] ?? EVENT_TYPE_BADGE["en_ligne"]!;
  const isCancelled = event.status === "cancelled";
  const isPast      = event.status === "past";

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-10">
      {/* Breadcrumb */}
      <nav aria-label="Fil d'Ariane" className="mb-8">
        <ol className="flex items-center gap-2 text-xs text-charcoal-400">
          <li><Link href="/evenements" className="hover:text-rose-600 transition-colors">Événements</Link></li>
          <li aria-hidden="true">›</li>
          <li className="text-charcoal-800 font-medium line-clamp-1 max-w-xs">{event.title}</li>
        </ol>
      </nav>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Contenu principal */}
        <div className="lg:col-span-2">
          {/* Visuel */}
          <div className="bg-charcoal-800 rounded-2xl overflow-hidden aspect-video flex items-center justify-center relative mb-8">
            <div className="absolute inset-0 bg-gradient-to-br from-charcoal-800 via-[#2a2920] to-[#1a1912]" />
            <div className="relative z-10 text-center px-8">
              <p className="font-display text-5xl font-extrabold text-white mb-3">
                BWT<span className="text-rose-400">.</span>
              </p>
              <span className="inline-block px-4 py-2 bg-rose-500 text-white text-sm font-semibold rounded-full">
                {event.title}
              </span>
            </div>
          </div>

          {/* Alerte annulation */}
          {isCancelled && (
            <div className="mb-6 bg-error-50 border border-error-500/30 rounded-xl px-5 py-3">
              <p className="text-sm text-error-700 font-medium">
                Cet événement a été annulé.
              </p>
            </div>
          )}

          {/* Alerte passé */}
          {isPast && !isCancelled && (
            <div className="mb-6 bg-neutral-100 border border-neutral-200 rounded-xl px-5 py-3">
              <p className="text-sm text-charcoal-400 font-medium">
                Cet événement est terminé.
              </p>
            </div>
          )}

          {/* En-tête */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2 mb-4">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${typeBadge.className}`}>
                {typeBadge.label}
              </span>
              {event.is_members_only && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-50 text-rose-700">
                  Membres uniquement
                </span>
              )}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-charcoal-900 mb-3">
              {event.title}
            </h1>
            {event.organizer && (
              <p className="text-lg text-charcoal-400">
                Organisé par <span className="font-medium text-charcoal-700">{event.organizer}</span>
              </p>
            )}
          </div>

          {/* Description */}
          <div className="bg-white border border-neutral-200 rounded-2xl p-8 mb-6">
            <h2 className="font-display text-lg font-bold text-charcoal-900 mb-5">
              À propos de l'événement
            </h2>
            <div className="text-charcoal-600 leading-relaxed whitespace-pre-wrap text-sm">
              {event.description}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3">
            {isCancelled ? (
              <span className="inline-flex items-center h-12 px-5 rounded-md bg-neutral-100 text-charcoal-400 text-sm font-medium">
                Événement annulé
              </span>
            ) : isPast ? (
              <span className="inline-flex items-center h-12 px-5 rounded-md bg-neutral-100 text-charcoal-400 text-sm font-medium">
                Cet événement est terminé
              </span>
            ) : event.registration_url ? (
              event.is_members_only ? (
                <div className="bg-rose-50 border border-rose-200 rounded-xl px-5 py-4">
                  <p className="text-sm text-charcoal-700 font-medium mb-3">
                    Cet événement est réservé aux membres BWT.
                  </p>
                  <Button as="a" href="/connexion" variant="primary" size="md">
                    Se connecter pour s'inscrire
                  </Button>
                </div>
              ) : (
                <Button
                  as="a"
                  href={event.registration_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="lg"
                >
                  S'inscrire à l'événement →
                </Button>
              )
            ) : null}
            <CopyUrlButton />
          </div>
        </div>

        {/* Colonne latérale */}
        <aside className="space-y-5">
          {/* Informations pratiques */}
          <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-5">
            <h2 className="font-display text-sm font-bold text-charcoal-900 uppercase tracking-wider">
              Informations pratiques
            </h2>

            <div className="flex items-start gap-3">
              <span className="w-9 h-9 bg-rose-50 rounded-lg flex items-center justify-center text-sm flex-shrink-0" aria-hidden="true">📅</span>
              <div>
                <p className="text-xs text-charcoal-400 mb-0.5">Date</p>
                <p className="text-sm font-semibold text-charcoal-900">
                  {formatDateTime(event.starts_at)}
                </p>
                {event.ends_at && (
                  <p className="text-xs text-charcoal-400 mt-0.5">
                    jusqu'au {formatDate(event.ends_at)}
                  </p>
                )}
              </div>
            </div>

            {event.location && (
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 bg-rose-50 rounded-lg flex items-center justify-center text-sm flex-shrink-0" aria-hidden="true">📍</span>
                <div>
                  <p className="text-xs text-charcoal-400 mb-0.5">Lieu</p>
                  <p className="text-sm font-semibold text-charcoal-900">{event.location}</p>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3">
              <span className="w-9 h-9 bg-rose-50 rounded-lg flex items-center justify-center text-sm flex-shrink-0" aria-hidden="true">🎯</span>
              <div>
                <p className="text-xs text-charcoal-400 mb-0.5">Format</p>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${typeBadge.className}`}>
                  {typeBadge.label}
                </span>
              </div>
            </div>
          </div>

          {/* Invitation */}
          <div className="bg-charcoal-900 rounded-xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/15 rounded-full blur-xl -translate-y-1/2 translate-x-1/2" aria-hidden="true" />
            <div className="relative">
              <p className="font-display text-sm font-bold text-white mb-2">
                Ne ratez plus aucun événement
              </p>
              <p className="text-xs text-white/50 leading-relaxed mb-4">
                Les membres BWT reçoivent les annonces en avant-première.
              </p>
              <Button as="a" href="/rejoindre" variant="primary" size="sm" fullWidth>
                Rejoindre BWT
              </Button>
            </div>
          </div>

          {/* Lien retour */}
          <Link
            href="/evenements"
            className="flex items-center gap-2 text-sm text-charcoal-400 hover:text-rose-600 transition-colors"
          >
            <span aria-hidden="true">←</span>
            Retour aux événements
          </Link>
        </aside>
      </div>
    </div>
  );
}
