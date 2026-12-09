import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

import { getPublicMemberBySlug } from "@/lib/queries/members";
import { Avatar } from "@/components/ui/Avatar";
import { AvailabilityBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CopyUrlButton } from "@/components/public/CopyUrlButton";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const profile = await getPublicMemberBySlug(slug);

  if (!profile) {
    return { title: "Profil non disponible" };
  }

  const displayName = profile.last_name
    ? `${profile.first_name} ${profile.last_name}`
    : profile.first_name;

  return {
    title: displayName,
    description:
      profile.bio ??
      `Découvrez le profil de ${displayName} sur la plateforme BWT — Beninese Women In Tech.`,
  };
}

const EXPERIENCE_LABELS: Record<string, string> = {
  etudiante:    "Étudiante",
  debutante:    "Débutante (< 2 ans)",
  intermediaire: "Intermédiaire (2–5 ans)",
  experte:      "Experte (5 ans +)",
};

const SOCIAL_ICONS: Record<string, { label: string; icon: string }> = {
  linkedin_url:  { label: "LinkedIn",  icon: "in" },
  github_url:    { label: "GitHub",    icon: "⌥" },
  portfolio_url: { label: "Portfolio", icon: "◈" },
  twitter_url:   { label: "Twitter/X", icon: "𝕏" },
};

export default async function MembreProfilePage({ params }: { params: Params }) {
  const { slug } = await params;
  const profile = await getPublicMemberBySlug(slug);

  if (!profile) {
    notFound();
  }

  const displayName = profile.last_name
    ? `${profile.first_name} ${profile.last_name}`
    : profile.first_name;

  const location = [profile.city, profile.country].filter(Boolean).join(", ");

  const socialLinks = [
    { key: "linkedin_url",  url: profile.linkedin_url },
    { key: "github_url",    url: profile.github_url },
    { key: "portfolio_url", url: profile.portfolio_url },
    { key: "twitter_url",   url: profile.twitter_url },
    ...(profile.other_url
      ? [{ key: "other", url: profile.other_url, label: profile.other_url_label ?? "Autre" }]
      : []),
  ].filter((s) => s.url);

  const hasProjects = profile.projects.length > 0;
  const hasSkills   = profile.skills.length > 0;

  return (
    <>
      {/* En-tête profil */}
      <section className="bg-white border-b border-neutral-200 pt-10 pb-0">
        <div className="max-w-[1280px] mx-auto px-6">
          {/* Breadcrumb */}
          <nav aria-label="Fil d'Ariane" className="mb-6">
            <ol className="flex items-center gap-2 text-xs text-charcoal-400">
              <li>
                <Link href="/membres" className="hover:text-rose-600 transition-colors">
                  Nos membres
                </Link>
              </li>
              <li aria-hidden="true">›</li>
              <li className="text-charcoal-800 font-medium">{displayName}</li>
            </ol>
          </nav>

          {/* Bloc identité */}
          <div className="flex flex-col sm:flex-row gap-6 items-start pb-10">
            <Avatar
              src={profile.avatar_url}
              firstName={profile.first_name}
              lastName={profile.last_name}
              size="2xl"
              className="flex-shrink-0"
            />

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                <div>
                  <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-charcoal-900 mb-1">
                    {displayName}
                  </h1>
                  {profile.title && (
                    <p className="text-lg text-charcoal-400">{profile.title}</p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <CopyUrlButton />
                  {profile.allow_contact_form && (
                    <Button as="a" href="#contact" variant="primary" size="md">
                      Contacter {profile.first_name}
                    </Button>
                  )}
                </div>
              </div>

              {/* Méta */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-charcoal-400">
                {location && (
                  <span className="flex items-center gap-1.5">
                    <span aria-hidden="true">📍</span>
                    {location}
                  </span>
                )}
                {profile.experience_level && (
                  <span className="flex items-center gap-1.5">
                    <span aria-hidden="true">⭐</span>
                    {EXPERIENCE_LABELS[profile.experience_level] ?? profile.experience_level}
                  </span>
                )}
                {profile.is_available && (
                  <AvailabilityBadge />
                )}
              </div>

              {/* Domaines */}
              {profile.domains.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {profile.domains.map((domain) => (
                    <span
                      key={domain}
                      className="bg-rose-50 text-rose-700 rounded-full px-3 py-1 text-xs font-medium"
                    >
                      {domain}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Corps du profil */}
      <div className="max-w-[1280px] mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Colonne principale */}
          <div className="lg:col-span-2 space-y-10">
            {/* Biographie */}
            {profile.bio && (
              <section aria-labelledby="bio-title">
                <h2
                  id="bio-title"
                  className="font-display text-lg font-bold text-charcoal-900 mb-4"
                >
                  À propos
                </h2>
                <p className="text-charcoal-600 leading-relaxed whitespace-pre-wrap">
                  {profile.bio}
                </p>
              </section>
            )}

            {/* Compétences */}
            {hasSkills && (
              <section aria-labelledby="skills-title">
                <h2
                  id="skills-title"
                  className="font-display text-lg font-bold text-charcoal-900 mb-4"
                >
                  Compétences
                </h2>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-neutral-100 text-charcoal-700 rounded-full px-3 py-1 text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Projets */}
            {hasProjects && (
              <section aria-labelledby="projets-title">
                <h2
                  id="projets-title"
                  className="font-display text-lg font-bold text-charcoal-900 mb-5"
                >
                  Projets & réalisations
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {profile.projects.map((project) => (
                    <div
                      key={project.id}
                      className="bg-white border border-neutral-200 rounded-xl p-5 hover:border-rose-200 transition-colors"
                    >
                      <h3 className="font-display text-sm font-bold text-charcoal-900 mb-2">
                        {project.title}
                      </h3>
                      {project.description && (
                        <p className="text-sm text-charcoal-400 leading-relaxed mb-3 line-clamp-3">
                          {project.description}
                        </p>
                      )}
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:text-rose-700 transition-colors"
                        >
                          Voir le projet
                          <span aria-hidden="true">→</span>
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Formulaire de contact */}
            {profile.allow_contact_form && (
              <section
                id="contact"
                aria-labelledby="contact-title"
                className="bg-neutral-50 border border-neutral-200 rounded-2xl p-8 scroll-mt-20"
              >
                <h2
                  id="contact-title"
                  className="font-display text-lg font-bold text-charcoal-900 mb-1"
                >
                  Contacter {profile.first_name}
                </h2>
                <p className="text-sm text-charcoal-400 mb-6">
                  Votre message sera transmis par email. L'adresse email de{" "}
                  {profile.first_name} ne vous sera jamais communiquée.
                </p>
                <ContactForm recipientSlug={profile.slug} recipientFirstName={profile.first_name} />
              </section>
            )}
          </div>

          {/* Colonne latérale */}
          <aside className="space-y-6">
            {/* Liens professionnels */}
            {socialLinks.length > 0 && (
              <div className="bg-white border border-neutral-200 rounded-xl p-6">
                <h2 className="font-display text-sm font-bold text-charcoal-900 mb-4 uppercase tracking-wider">
                  Liens
                </h2>
                <div className="flex flex-col gap-3">
                  {socialLinks.map((link) => {
                    const meta = SOCIAL_ICONS[link.key];
                    const label = meta?.label ?? (link as { label?: string }).label ?? "Lien";
                    const icon  = meta?.icon ?? "→";
                    return (
                      <a
                        key={link.key}
                        href={link.url!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 text-sm text-charcoal-600 hover:text-rose-600 transition-colors group"
                      >
                        <span className="w-8 h-8 bg-neutral-100 rounded-lg flex items-center justify-center text-xs font-bold group-hover:bg-rose-50 group-hover:text-rose-600 transition-colors flex-shrink-0">
                          {icon}
                        </span>
                        <span className="truncate">{label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Email public */}
            {profile.email && (
              <div className="bg-white border border-neutral-200 rounded-xl p-6">
                <h2 className="font-display text-sm font-bold text-charcoal-900 mb-3 uppercase tracking-wider">
                  Email
                </h2>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-sm text-rose-600 hover:text-rose-700 transition-colors break-all"
                >
                  {profile.email}
                </a>
              </div>
            )}

            {/* Invitation non-membre */}
            <div className="bg-charcoal-900 rounded-xl p-6 relative overflow-hidden">
              <div
                className="absolute top-0 right-0 w-24 h-24 bg-rose-500/15 rounded-full blur-xl -translate-y-1/2 translate-x-1/2"
                aria-hidden="true"
              />
              <div className="relative">
                <p className="font-display text-sm font-bold text-white mb-2">
                  Rejoignez BWT
                </p>
                <p className="text-xs text-white/50 leading-relaxed mb-4">
                  Créez votre propre profil et intégrez la communauté.
                </p>
                <Button as="a" href="/rejoindre" variant="primary" size="sm" fullWidth>
                  Soumettre ma candidature
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

// ── Formulaire de contact inline ──────────────────────────────

function ContactForm({
  recipientSlug,
  recipientFirstName,
}: {
  recipientSlug: string;
  recipientFirstName: string;
}) {
  return (
    <form
      action="/api/contact/membre"
      method="POST"
      className="space-y-4"
    >
      <input type="hidden" name="recipient_slug" value={recipientSlug} />

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-charcoal-800 mb-1.5">
            Votre nom <span className="text-rose-500" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="sender_name"
            type="text"
            required
            placeholder="Prénom et nom"
            className="h-11 w-full px-3.5 rounded-md border border-neutral-200 bg-white text-sm text-charcoal-800 placeholder:text-charcoal-200 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-charcoal-800 mb-1.5">
            Votre email <span className="text-rose-500" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="sender_email"
            type="email"
            required
            placeholder="votre@email.com"
            className="h-11 w-full px-3.5 rounded-md border border-neutral-200 bg-white text-sm text-charcoal-800 placeholder:text-charcoal-200 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-charcoal-800 mb-1.5">
          Message <span className="text-rose-500" aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          placeholder={`Bonjour ${recipientFirstName},`}
          className="w-full px-3.5 py-3 rounded-md border border-neutral-200 bg-white text-sm text-charcoal-800 placeholder:text-charcoal-200 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors resize-none"
        />
      </div>

      <Button type="submit" variant="primary" size="md">
        Envoyer le message
      </Button>
    </form>
  );
}
