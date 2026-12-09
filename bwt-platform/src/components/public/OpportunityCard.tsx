import Link from "next/link";
import { OpportunityBadge } from "@/components/ui/Badge";
import { formatDeadline, isExpired, isUrgent } from "@/lib/utils/date";
import type { OpportunityCard as OpportunityCardType } from "@/types/models";

type OpportunityCardProps = {
  opportunity: OpportunityCardType;
  variant?: "list" | "compact";
};

export function OpportunityCard({
  opportunity,
  variant = "list",
}: OpportunityCardProps) {
  const expired = isExpired(opportunity.deadline);
  const urgent  = isUrgent(opportunity.deadline);
  const deadline = formatDeadline(opportunity.deadline);
  const location = opportunity.is_remote
    ? "Remote"
    : opportunity.location ?? null;

  if (variant === "compact") {
    return (
      <Link
        href={`/opportunites/${opportunity.slug}`}
        className="group block bg-white border border-neutral-200 rounded-xl p-5 shadow-1 hover:shadow-2 hover:border-rose-200 transition-all duration-200"
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <OpportunityBadge type={opportunity.type} />
          {opportunity.is_members_only && (
            <span className="text-xs font-medium text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
              Membres
            </span>
          )}
        </div>
        <p className="font-display text-sm font-semibold text-charcoal-900 line-clamp-2 mb-1">
          {opportunity.title}
        </p>
        <p className="text-xs text-charcoal-400 mb-2">{opportunity.organization}</p>
        <p className={`text-xs font-medium ${urgent ? "text-warning-500" : expired ? "text-charcoal-200" : "text-charcoal-400"}`}>
          {deadline}
        </p>
      </Link>
    );
  }

  return (
    <Link
      href={`/opportunites/${opportunity.slug}`}
      className={[
        "group flex items-center gap-6 bg-white border rounded-xl p-6 shadow-1",
        "hover:shadow-2 hover:border-rose-200 hover:border-l-rose-500 transition-all duration-200",
        "border-l-[3px]",
        expired ? "opacity-60 border-neutral-200 border-l-neutral-200" : "border-neutral-200 border-l-transparent",
        "focus-visible:outline-2 focus-visible:outline-rose-500",
      ].join(" ")}
      aria-label={`Voir l'opportunité : ${opportunity.title}`}
    >
      {/* Badge type */}
      <div className="flex-shrink-0">
        <OpportunityBadge type={opportunity.type} />
      </div>

      {/* Contenu */}
      <div className="flex-1 min-w-0">
        <p className="font-display text-base font-semibold text-charcoal-900 truncate mb-0.5">
          {opportunity.title}
        </p>
        <p className="text-sm text-charcoal-400 mb-3">{opportunity.organization}</p>
        <div className="flex flex-wrap items-center gap-4 text-xs text-charcoal-400">
          {location && (
            <span className="flex items-center gap-1">
              <span aria-hidden="true">📍</span> {location}
            </span>
          )}
          <span
            className={[
              "flex items-center gap-1 font-medium",
              expired  ? "text-charcoal-200" :
              urgent   ? "text-warning-500"  : "text-charcoal-400",
            ].join(" ")}
          >
            <span aria-hidden="true">⏰</span>
            {expired ? "Expirée" : deadline}
          </span>
          {opportunity.is_members_only && (
            <span className="text-rose-600 font-medium">· Membres uniquement</span>
          )}
        </div>
      </div>

      {/* Tags */}
      {opportunity.tags.length > 0 && (
        <div className="hidden md:flex gap-2 flex-shrink-0">
          {opportunity.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="bg-neutral-100 text-charcoal-600 rounded px-2 py-0.5 text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Flèche */}
      <span
        className="hidden md:block flex-shrink-0 text-charcoal-200 group-hover:text-rose-500 group-hover:translate-x-1 transition-all duration-150 text-lg"
        aria-hidden="true"
      >
        →
      </span>
    </Link>
  );
}
