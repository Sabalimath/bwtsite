import Link from "next/link";
import { formatDate, formatDateTime } from "@/lib/utils/date";
import type { EventCard as EventCardType } from "@/types/models";

type EventCardProps = {
  event: EventCardType;
  variant?: "default" | "featured";
};

const EVENT_TYPE_BADGE: Record<string, { label: string; className: string }> = {
  en_ligne:   { label: "En ligne",   className: "bg-[#E0F2FE] text-[#0369A1]" },
  presentiel: { label: "Présentiel", className: "bg-[#ECFDF5] text-[#065F46]" },
  hybride:    { label: "Hybride",    className: "bg-[#EDE9FE] text-[#5B21B6]" },
};

export function EventCard({ event, variant = "default" }: EventCardProps) {
  const typeBadge = EVENT_TYPE_BADGE[event.type] ?? EVENT_TYPE_BADGE["en_ligne"]!;
  const isCancelled = event.status === "cancelled";
  const isPast      = event.status === "past";

  if (variant === "featured") {
    return (
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Visuel */}
        <div className="bg-charcoal-800 rounded-xl overflow-hidden aspect-video flex items-center justify-center relative">
          <div className="absolute inset-0 bg-gradient-to-br from-charcoal-800 via-[#2a2920] to-[#1a1912]" />
          <div className="relative z-10 text-center px-8">
            <p className="font-display text-3xl font-extrabold text-white mb-3">
              BWT<span className="text-rose-400">.</span>
            </p>
            <span className="inline-block px-4 py-1.5 bg-rose-500 text-white text-sm font-semibold rounded-full mb-3">
              {event.title}
            </span>
            <p className="text-sm text-white/60">{formatDate(event.starts_at)}</p>
          </div>
        </div>

        {/* Contenu */}
        <div>
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mb-4 ${typeBadge.className}`}
          >
            {typeBadge.label}
            {event.is_members_only && " · Membres uniquement"}
          </span>

          <h2 className="font-display text-3xl font-bold text-charcoal-900 mb-3 leading-tight">
            {event.title}
          </h2>

          <div className="flex flex-col gap-3 mb-8">
            <div className="flex items-center gap-3 text-sm text-charcoal-600">
              <span className="w-8 h-8 bg-rose-50 rounded flex items-center justify-center text-base flex-shrink-0" aria-hidden="true">📅</span>
              <span>{formatDateTime(event.starts_at)}</span>
            </div>
            {event.location && (
              <div className="flex items-center gap-3 text-sm text-charcoal-600">
                <span className="w-8 h-8 bg-rose-50 rounded flex items-center justify-center text-base flex-shrink-0" aria-hidden="true">📍</span>
                <span>{event.location}</span>
              </div>
            )}
            {event.organizer && (
              <div className="flex items-center gap-3 text-sm text-charcoal-600">
                <span className="w-8 h-8 bg-rose-50 rounded flex items-center justify-center text-base flex-shrink-0" aria-hidden="true">🏢</span>
                <span>Organisé par {event.organizer}</span>
              </div>
            )}
          </div>

          <div className="flex gap-3 flex-wrap">
            {isCancelled ? (
              <span className="inline-flex items-center h-12 px-5 rounded-md bg-neutral-100 text-charcoal-400 text-sm font-medium">
                Événement annulé
              </span>
            ) : (
              <Link
                href={`/evenements/${event.slug}`}
                className="inline-flex items-center h-12 px-5 rounded-md bg-rose-500 text-white text-sm font-medium hover:bg-rose-600 transition-colors"
              >
                {isPast ? "Voir le récapitulatif" : "S'inscrire à l'événement"}
              </Link>
            )}
            <Link
              href={`/evenements/${event.slug}`}
              className="inline-flex items-center h-12 px-5 rounded-md text-charcoal-600 text-sm font-medium hover:bg-neutral-100 transition-colors"
            >
              En savoir plus
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Link
      href={`/evenements/${event.slug}`}
      className="group block bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-1 hover:shadow-2 hover:border-rose-200 transition-all duration-200 hover:-translate-y-0.5"
    >
      {/* Cover */}
      <div className="bg-charcoal-800 aspect-video flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal-800 to-charcoal-900" />
        <p className="relative z-10 font-display text-xl font-bold text-white/40">
          BWT<span className="text-rose-400/60">.</span>
        </p>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${typeBadge.className}`}>
            {typeBadge.label}
          </span>
          {isCancelled && (
            <span className="text-xs text-error-600 font-medium">Annulé</span>
          )}
          {event.is_members_only && (
            <span className="text-xs text-rose-600 font-medium bg-rose-50 px-2 py-0.5 rounded-full">
              Membres
            </span>
          )}
        </div>

        <h3 className="font-display text-base font-semibold text-charcoal-900 mb-1 group-hover:text-rose-600 transition-colors line-clamp-2">
          {event.title}
        </h3>
        <p className="text-sm text-charcoal-400">{formatDate(event.starts_at)}</p>
        {event.location && (
          <p className="text-xs text-charcoal-400 mt-1 flex items-center gap-1">
            <span aria-hidden="true">📍</span> {event.location}
          </p>
        )}
      </div>
    </Link>
  );
}
