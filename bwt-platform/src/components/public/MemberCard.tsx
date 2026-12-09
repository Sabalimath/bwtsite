import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { AvailabilityBadge } from "@/components/ui/Badge";
import type { PublicMemberCard } from "@/types/models";

type MemberCardProps = {
  member: PublicMemberCard;
};

export function MemberCard({ member }: MemberCardProps) {
  const displayName = member.last_name
    ? `${member.first_name} ${member.last_name}`
    : member.first_name;

  const location = [member.city, member.country].filter(Boolean).join(", ");

  return (
    <Link
      href={`/membres/${member.slug}`}
      className="group block bg-white border border-neutral-200 rounded-xl p-6 shadow-1 hover:shadow-2 hover:border-rose-200 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-rose-500"
      aria-label={`Voir le profil de ${displayName}`}
    >
      {/* En-tête */}
      <div className="flex items-start gap-4 mb-5">
        <Avatar
          src={member.avatar_url}
          firstName={member.first_name}
          lastName={member.last_name}
          size="md"
        />
        <div className="min-w-0">
          <p className="font-display text-base font-semibold text-charcoal-900 truncate">
            {displayName}
          </p>
          {member.title && (
            <p className="text-sm text-charcoal-400 truncate mt-0.5">
              {member.title}
            </p>
          )}
          {location && (
            <p className="text-xs text-charcoal-400 mt-1 flex items-center gap-1">
              <span aria-hidden="true">📍</span>
              {location}
            </p>
          )}
        </div>
      </div>

      {/* Domaines & disponibilité */}
      <div className="flex flex-wrap gap-2">
        {member.domains.slice(0, 3).map((domain) => (
          <span
            key={domain}
            className="inline-block bg-neutral-100 text-charcoal-600 rounded px-2 py-0.5 text-xs font-medium group-hover:bg-rose-50 group-hover:text-rose-700 transition-colors"
          >
            {domain}
          </span>
        ))}
        {member.is_available && <AvailabilityBadge />}
      </div>
    </Link>
  );
}
