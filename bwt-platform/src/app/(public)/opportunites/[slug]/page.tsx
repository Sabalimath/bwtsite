import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

import { getOpportunityBySlug } from "@/lib/queries/opportunities";
import { OpportunityBadge } from "@/components/ui/Badge";
import { CopyUrlButton } from "@/components/public/CopyUrlButton";
import { formatDate, formatDeadline, isExpired } from "@/lib/utils/date";
import { Button } from "@/components/ui/Button";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const opportunity = await getOpportunityBySlug(slug, false);

  if (!opportunity) return { title: "Opportunité introuvable" };

  return {
    title: opportunity.title,
    description: `${opportunity.organization} — ${opportunity.description.slice(0, 160)}`,
  };
}

export default async function OpportuniteDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const opportunity = await getOpportunityBySlug(slug, false);

  if (!opportunity) notFound();

  const expired  = isExpired(opportunity.deadline);
  const deadline = formatDeadline(opportunity.deadline);
  const location = opportunity.is_remote ? "Remote / International" : opportunity.location;

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-10">
      {/* Breadcrumb */}
      <nav aria-label="Fil d'Ariane" className="mb-8">
        <ol className="flex items-center gap-2 text-xs text-charcoal-400">
          <li><Link href="/opportunites" className="hover:text-rose-600 transition-colors">Opportunités</Link></li>
          <li aria-hidden="true">›</li>
          <li className="text-charcoal-800 font-medium line-clamp-1 max-w-xs">{opportunity.title}</li>
        </ol>
      </nav>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Contenu principal */}
        <div className="lg:col-span-2">
          {/* Badge expirée */}
          {expired && (
            <div className="mb-6 bg-warning-50 border border-warning-500/30 rounded-xl px-5 py-3">
              <p className="text-sm text-warning-700 font-medium">
                La date limite de candidature est dépassée. Cette opportunité est archivée.
              </p>
            </div>
          )}

          {/* En-tête */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <OpportunityBadge type={opportunity.type} />
              {opportunity.is_members_only && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-50 text-rose-700">
                  Membres uniquement
                </span>
              )}
              {opportunity.is_featured && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-charcoal-900 text-white">
                  ✦ En vedette
                </span>
              )}
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-charcoal-900 mb-3">
              {opportunity.title}
            </h1>
            <p className="text-xl text-charcoal-400 font-medium">{opportunity.organization}</p>
          </div>

          {/* Description */}
          <div className="bg-white border border-neutral-200 rounded-2xl p-8 mb-6">
            <h2 className="font-display text-lg font-bold text-charcoal-900 mb-5">
              Description
            </h2>
            <div className="prose prose-sm max-w-none text-charcoal-600 leading-relaxed whitespace-pre-wrap">
              {opportunity.description}
            </div>
          </div>

          {/* Tags */}
          {opportunity.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {opportunity.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-neutral-100 text-charcoal-600 rounded-full px-3 py-1 text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap gap-3">
            {expired ? (
              <span className="inline-flex items-center h-12 px-5 rounded-md bg-neutral-100 text-charcoal-400 text-sm font-medium cursor-not-allowed">
                Date limite dépassée
              </span>
            ) : (
              <Button
                as="a"
                href={opportunity.external_url}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
              >
                Postuler / En savoir plus →
              </Button>
            )}
            <CopyUrlButton />
          </div>
        </div>

        {/* Colonne latérale */}
        <aside className="space-y-5">
          {/* Méta */}
          <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-5">
            <h2 className="font-display text-sm font-bold text-charcoal-900 uppercase tracking-wider">
              Informations
            </h2>

            {/* Date limite */}
            <div className="flex items-start gap-3">
              <span className="w-9 h-9 bg-rose-50 rounded-lg flex items-center justify-center text-sm flex-shrink-0" aria-hidden="true">
                ⏰
              </span>
              <div>
                <p className="text-xs text-charcoal-400 mb-0.5">Date limite</p>
                <p className={`text-sm font-semibold ${expired ? "text-charcoal-200" : "text-charcoal-900"}`}>
                  {formatDate(opportunity.deadline)}
                </p>
                <p className={`text-xs font-medium ${expired ? "text-charcoal-200" : "text-rose-600"}`}>
                  {expired ? "Expirée" : deadline}
                </p>
              </div>
            </div>

            {/* Localisation */}
            {location && (
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 bg-rose-50 rounded-lg flex items-center justify-center text-sm flex-shrink-0" aria-hidden="true">
                  📍
                </span>
                <div>
                  <p className="text-xs text-charcoal-400 mb-0.5">Lieu</p>
                  <p className="text-sm font-semibold text-charcoal-900">{location}</p>
                </div>
              </div>
            )}

            {/* Publication */}
            <div className="flex items-start gap-3">
              <span className="w-9 h-9 bg-rose-50 rounded-lg flex items-center justify-center text-sm flex-shrink-0" aria-hidden="true">
                📅
              </span>
              <div>
                <p className="text-xs text-charcoal-400 mb-0.5">Publié le</p>
                <p className="text-sm font-semibold text-charcoal-900">
                  {formatDate(opportunity.created_at)}
                </p>
              </div>
            </div>
          </div>

          {/* Invitation membres */}
          <div className="bg-charcoal-900 rounded-xl p-6 relative overflow-hidden">
            <div
              className="absolute top-0 right-0 w-24 h-24 bg-rose-500/15 rounded-full blur-xl -translate-y-1/2 translate-x-1/2"
              aria-hidden="true"
            />
            <div className="relative">
              <p className="font-display text-sm font-bold text-white mb-2">
                Accédez à plus d'opportunités
              </p>
              <p className="text-xs text-white/50 leading-relaxed mb-4">
                Les membres BWT ont accès à des opportunités exclusives non visibles publiquement.
              </p>
              <Button as="a" href="/rejoindre" variant="primary" size="sm" fullWidth>
                Rejoindre BWT
              </Button>
            </div>
          </div>

          {/* Lien retour */}
          <Link
            href="/opportunites"
            className="flex items-center gap-2 text-sm text-charcoal-400 hover:text-rose-600 transition-colors"
          >
            <span aria-hidden="true">←</span>
            Retour aux opportunités
          </Link>
        </aside>
      </div>
    </div>
  );
}
