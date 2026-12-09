import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAdminMemberById } from "@/lib/queries/admin";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { MemberAdminActions } from "@/components/admin/MemberAdminActions";
import { formatDate } from "@/lib/utils/date";

type Params = Promise<{ id: string }>;

export const metadata: Metadata = {
  title: "Fiche membre — Admin",
  robots: { index: false },
};

const ROLE_OPTIONS = [
  { value: "member",      label: "Membre active" },
  { value: "moderator",   label: "Modératrice" },
  { value: "super_admin", label: "Super-administratrice" },
];

const EXPERIENCE_LABELS: Record<string, string> = {
  etudiante:    "Étudiante",
  debutante:    "Débutante",
  intermediaire: "Intermédiaire",
  experte:      "Experte",
};

export default async function AdminMemberDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  const member = await getAdminMemberById(id);
  if (!member) notFound();

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center gap-3">
        <Link href="/admin/membres" className="text-sm font-medium text-charcoal-400 hover:text-rose-600 transition-colors">
          ← Membres
        </Link>
        <span className="text-charcoal-200" aria-hidden="true">/</span>
        <h1 className="font-display text-xl font-bold text-charcoal-900">
          {member.first_name} {member.last_name}
        </h1>
        <Badge variant={member.is_active ? "success" : "error"} dot>
          {member.is_active ? "Active" : "Inactive"}
        </Badge>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Profil */}
        <div className="lg:col-span-2 space-y-5">
          {/* Identité */}
          <div className="bg-white border border-neutral-200 rounded-2xl p-6">
            <div className="flex items-start gap-5 mb-6">
              <Avatar
                src={member.avatar_url}
                firstName={member.first_name}
                lastName={member.last_name}
                size="xl"
              />
              <div>
                <p className="font-display text-xl font-bold text-charcoal-900">
                  {member.first_name} {member.last_name}
                </p>
                {member.title && <p className="text-charcoal-400 mt-0.5">{member.title}</p>}
                {member.country && <p className="text-sm text-charcoal-400 mt-1">📍 {member.city ? `${member.city}, ` : ""}{member.country}</p>}
              </div>
            </div>

            <dl className="grid sm:grid-cols-2 gap-4 text-sm">
              {[
                { label: "Slug",          value: member.slug },
                { label: "Rôle",          value: ROLE_OPTIONS.find((r) => r.value === member.role)?.label ?? member.role },
                { label: "Inscrite le",   value: formatDate(member.created_at) },
                { label: "Dernière connexion", value: member.last_seen_at ? formatDate(member.last_seen_at) : "—" },
                { label: "Domaines",      value: member.domains.join(", ") || "—" },
                { label: "Niveau",        value: member.experience_level ? EXPERIENCE_LABELS[member.experience_level] : "—" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-xs font-semibold text-charcoal-400 mb-0.5">{label}</dt>
                  <dd className="text-charcoal-800">{value}</dd>
                </div>
              ))}
            </dl>

            {member.bio && (
              <div className="mt-5">
                <dt className="text-xs font-semibold text-charcoal-400 mb-1">Biographie</dt>
                <dd className="text-sm text-charcoal-700 leading-relaxed whitespace-pre-wrap bg-neutral-50 rounded-lg p-4">
                  {member.bio}
                </dd>
              </div>
            )}
          </div>

          {/* Liens */}
          {(member.linkedin_url || member.github_url || member.portfolio_url) && (
            <div className="bg-white border border-neutral-200 rounded-2xl p-6">
              <h2 className="font-display text-sm font-bold text-charcoal-900 uppercase tracking-wider mb-4">Liens</h2>
              <div className="space-y-2 text-sm">
                {member.linkedin_url && <a href={member.linkedin_url} target="_blank" rel="noopener noreferrer" className="block text-rose-600 hover:text-rose-700 transition-colors truncate">LinkedIn →</a>}
                {member.github_url   && <a href={member.github_url}   target="_blank" rel="noopener noreferrer" className="block text-rose-600 hover:text-rose-700 transition-colors truncate">GitHub →</a>}
                {member.portfolio_url && <a href={member.portfolio_url} target="_blank" rel="noopener noreferrer" className="block text-rose-600 hover:text-rose-700 transition-colors truncate">Portfolio →</a>}
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <aside>
          <div className="bg-white border border-neutral-200 rounded-2xl p-6">
            <h2 className="font-display text-sm font-bold text-charcoal-900 uppercase tracking-wider mb-5">Actions</h2>
            <MemberAdminActions
              memberId={id}
              currentRole={member.role}
              isActive={member.is_active}
              roleOptions={ROLE_OPTIONS}
            />
          </div>

          {member.is_public_profile && (
            <div className="mt-4">
              <Link
                href={`/membres/${member.slug}`}
                target="_blank"
                className="flex items-center gap-2 text-sm text-charcoal-400 hover:text-rose-600 transition-colors"
              >
                Voir le profil public →
              </Link>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
