import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

import { getArticleBySlug } from "@/lib/queries/articles";
import { Avatar } from "@/components/ui/Avatar";
import { CopyUrlButton } from "@/components/public/CopyUrlButton";
import { formatDate } from "@/lib/utils/date";
import type { ArticleType } from "@/types/database";

type Params = Promise<{ slug: string }>;

const ARTICLE_TYPE_LABELS: Record<ArticleType, string> = {
  actualite:  "Actualité BWT",
  portrait:   "Portrait",
  ressource:  "Ressource",
  temoignage: "Témoignage",
};

const ARTICLE_TYPE_BADGE: Record<ArticleType, string> = {
  actualite:  "bg-rose-50 text-rose-700",
  portrait:   "bg-[#EDE9FE] text-[#5B21B6]",
  ressource:  "bg-[#ECFDF5] text-[#065F46]",
  temoignage: "bg-[#FEF9C3] text-[#713F12]",
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Article introuvable" };
  return {
    title: article.title,
    description: article.excerpt ?? article.content.slice(0, 160),
  };
}

export default async function ArticleDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) notFound();

  const articleType = article.type as ArticleType;
  const badgeClass  = ARTICLE_TYPE_BADGE[articleType] ?? "bg-neutral-100 text-charcoal-600";
  const typeLabel   = ARTICLE_TYPE_LABELS[articleType] ?? article.type;

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-10">
      {/* Breadcrumb */}
      <nav aria-label="Fil d'Ariane" className="mb-8">
        <ol className="flex items-center gap-2 text-xs text-charcoal-400">
          <li><Link href="/actualites" className="hover:text-rose-600 transition-colors">Actualités</Link></li>
          <li aria-hidden="true">›</li>
          <li className="text-charcoal-800 font-medium line-clamp-1 max-w-xs">{article.title}</li>
        </ol>
      </nav>

      <div className="max-w-3xl mx-auto">
        {/* Badge type */}
        <div className="mb-6">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${badgeClass}`}>
            {typeLabel}
          </span>
        </div>

        {/* Titre */}
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-charcoal-900 leading-tight mb-6">
          {article.title}
        </h1>

        {/* Méta auteur / date */}
        <div className="flex items-center gap-4 mb-8 pb-8 border-b border-neutral-200">
          {article.author ? (
            <div className="flex items-center gap-3">
              <Avatar
                src={article.author.avatar_url}
                firstName={article.author.first_name}
                lastName={article.author.last_name}
                size="sm"
              />
              <div>
                <p className="text-sm font-medium text-charcoal-800">
                  {article.author.first_name} {article.author.last_name}
                </p>
                {article.published_at && (
                  <p className="text-xs text-charcoal-400">
                    {formatDate(article.published_at)}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-rose-100 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-rose-600">BWT</span>
              </div>
              <div>
                <p className="text-sm font-medium text-charcoal-800">Équipe BWT</p>
                {article.published_at && (
                  <p className="text-xs text-charcoal-400">
                    {formatDate(article.published_at)}
                  </p>
                )}
              </div>
            </div>
          )}

          <div className="ml-auto">
            <CopyUrlButton />
          </div>
        </div>

        {/* Image à la une */}
        {article.cover_url && (
          <div className="mb-10 rounded-2xl overflow-hidden aspect-video bg-charcoal-800">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.cover_url}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Extrait */}
        {article.excerpt && (
          <p className="text-xl text-charcoal-600 leading-relaxed italic mb-8 font-medium">
            {article.excerpt}
          </p>
        )}

        {/* Corps de l'article */}
        <div className="prose prose-charcoal max-w-none text-charcoal-700 leading-relaxed whitespace-pre-wrap">
          {article.content}
        </div>

        {/* Tags */}
        {article.tags.length > 0 && (
          <div className="mt-10 pt-8 border-t border-neutral-200">
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-neutral-100 text-charcoal-600 rounded-full px-3 py-1 text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Mini profil auteur */}
        {article.author && (
          <div className="mt-10 pt-8 border-t border-neutral-200">
            <div className="bg-neutral-50 rounded-2xl p-6 flex items-start gap-4">
              <Avatar
                src={article.author.avatar_url}
                firstName={article.author.first_name}
                lastName={article.author.last_name}
                size="lg"
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-400 mb-1">
                  À propos de l'auteure
                </p>
                <p className="font-display text-lg font-bold text-charcoal-900">
                  {article.author.first_name} {article.author.last_name}
                </p>
                <Link
                  href={`/membres/${article.author.slug}`}
                  className="text-sm text-rose-600 hover:text-rose-700 font-medium transition-colors mt-1 inline-block"
                >
                  Voir le profil →
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-10 pt-8 border-t border-neutral-200 flex justify-between items-center">
          <Link
            href="/actualites"
            className="flex items-center gap-2 text-sm text-charcoal-400 hover:text-rose-600 transition-colors"
          >
            <span aria-hidden="true">←</span>
            Retour aux actualités
          </Link>
          <CopyUrlButton />
        </div>
      </div>
    </div>
  );
}
