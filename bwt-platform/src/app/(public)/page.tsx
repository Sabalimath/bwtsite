import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";

import { getFeaturedMembers, getMemberStats } from "@/lib/queries/members";
import { getRecentOpportunities } from "@/lib/queries/opportunities";
import { getNextEvent, getEventCount } from "@/lib/queries/events";
import { getActivePartners } from "@/lib/queries/partners";

import { MemberCard } from "@/components/public/MemberCard";
import { OpportunityCard } from "@/components/public/OpportunityCard";
import { EventCard } from "@/components/public/EventCard";
import { MemberCardSkeleton, OpportunityCardSkeleton } from "@/components/ui/Skeleton";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "BWT — Beninese Women In Tech",
  description:
    "Visibilité, réseau et opportunités pour les femmes béninoises dans la technologie.",
};

// ── Sections asynchrones ─────────────────────────────────────

async function HeroStats() {
  const [{ totalMembers, totalCountries }, eventCount] = await Promise.all([
    getMemberStats(),
    getEventCount(),
  ]);

  const stats = [
    { value: totalMembers,   label: "Membres actives" },
    { value: totalCountries, label: "Pays représentés" },
    { value: eventCount,     label: "Événements organisés" },
  ];

  return (
    <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-12 max-w-lg mx-auto lg:mx-0">
      {stats.map(({ value, label }) => (
        <div key={label} className="text-center lg:text-left">
          <p className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-none">
            {value > 0 ? value : "—"}
          </p>
          <p className="text-xs sm:text-sm text-white/50 mt-1 leading-snug">{label}</p>
        </div>
      ))}
    </div>
  );
}

async function FeaturedMembersSection() {
  const members = await getFeaturedMembers(6);

  if (members.length === 0) return null;

  return (
    <section aria-labelledby="membres-title" className="py-20 bg-white">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-rose-500 mb-2">
              La communauté
            </p>
            <h2
              id="membres-title"
              className="font-display text-3xl sm:text-4xl font-bold text-charcoal-900"
            >
              Membres en vedette
            </h2>
          </div>
          <Link
            href="/membres"
            className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-rose-600 hover:text-rose-700 transition-colors"
          >
            Voir toutes les membres
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {members.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Button as="a" href="/membres" variant="secondary" size="md">
            Voir toutes les membres
          </Button>
        </div>
      </div>
    </section>
  );
}

async function RecentOpportunitiesSection() {
  const opportunities = await getRecentOpportunities(3);

  return (
    <section aria-labelledby="opportunites-title" className="py-20 bg-neutral-50">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-rose-500 mb-2">
              Pour avancer
            </p>
            <h2
              id="opportunites-title"
              className="font-display text-3xl sm:text-4xl font-bold text-charcoal-900"
            >
              Dernières opportunités
            </h2>
          </div>
          <Link
            href="/opportunites"
            className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-rose-600 hover:text-rose-700 transition-colors"
          >
            Voir toutes les opportunités
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {opportunities.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-charcoal-400">
              Aucune opportunité pour le moment — revenez bientôt.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {opportunities.map((opportunity) => (
              <OpportunityCard key={opportunity.id} opportunity={opportunity} />
            ))}
          </div>
        )}

        <div className="mt-8 text-center sm:hidden">
          <Button as="a" href="/opportunites" variant="secondary" size="md">
            Voir toutes les opportunités
          </Button>
        </div>
      </div>
    </section>
  );
}

async function NextEventSection() {
  const event = await getNextEvent();

  if (!event) return null;

  return (
    <section aria-labelledby="evenement-title" className="py-20 bg-white">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-500 mb-2">
            Prochain rendez-vous
          </p>
          <h2
            id="evenement-title"
            className="font-display text-3xl sm:text-4xl font-bold text-charcoal-900"
          >
            Événement à venir
          </h2>
        </div>
        <EventCard event={event} variant="featured" />
      </div>
    </section>
  );
}

async function PartnersSection() {
  const partners = await getActivePartners();

  if (partners.length === 0) return null;

  return (
    <section aria-labelledby="partenaires-title" className="py-16 bg-neutral-50 border-t border-neutral-200">
      <div className="max-w-[1280px] mx-auto px-6">
        <p
          id="partenaires-title"
          className="text-xs font-semibold uppercase tracking-widest text-charcoal-200 text-center mb-10"
        >
          Nos partenaires
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
          {partners.map((partner) => (
            <a
              key={partner.id}
              href={partner.website_url ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={partner.name}
              className="opacity-50 hover:opacity-100 transition-opacity duration-200 grayscale hover:grayscale-0"
            >
              {partner.logo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={partner.logo_url}
                  alt={partner.name}
                  className="h-10 w-auto object-contain"
                />
              ) : (
                <span className="font-display text-sm font-bold text-charcoal-600">
                  {partner.name}
                </span>
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Sections statiques ───────────────────────────────────────

function PilarsSection() {
  const pillars = [
    {
      icon: "✦",
      title: "Visibilité",
      description:
        "Chaque membre dispose d'un profil professionnel public, partageable comme une carte de visite numérique. Vos compétences, projets et parcours mis en lumière.",
      href: "/membres",
      cta: "Voir les membres",
    },
    {
      icon: "⟡",
      title: "Réseau",
      description:
        "Rejoignez une communauté active de femmes béninoises dans la tech. Échangez, collaborez, trouvez des mentores ou des partenaires de projet.",
      href: "/rejoindre",
      cta: "Rejoindre BWT",
    },
    {
      icon: "◎",
      title: "Opportunités",
      description:
        "Emplois, stages, formations, bourses, hackathons — toutes les opportunités pertinentes pour les femmes dans la tech, centralisées au même endroit.",
      href: "/opportunites",
      cta: "Explorer les offres",
    },
  ];

  return (
    <section aria-labelledby="piliers-title" className="py-20 bg-white">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-500 mb-3">
            Notre approche
          </p>
          <h2
            id="piliers-title"
            className="font-display text-3xl sm:text-4xl font-bold text-charcoal-900 mb-4"
          >
            Trois piliers, une mission
          </h2>
          <p className="text-charcoal-400 text-lg leading-relaxed">
            BWT agit sur trois dimensions complémentaires pour
            accélérer la place des femmes béninoises dans la tech.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group bg-neutral-50 border border-neutral-200 rounded-2xl p-8 hover:border-rose-200 hover:bg-rose-50/30 transition-all duration-200"
            >
              <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center mb-6">
                <span className="text-rose-600 text-xl font-bold" aria-hidden="true">
                  {pillar.icon}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-charcoal-900 mb-3">
                {pillar.title}
              </h3>
              <p className="text-charcoal-400 text-sm leading-relaxed mb-6">
                {pillar.description}
              </p>
              <Link
                href={pillar.href}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-rose-600 hover:text-rose-700 transition-colors group-hover:gap-2"
              >
                {pillar.cta}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section
      aria-labelledby="cta-title"
      className="py-24 bg-charcoal-900 relative overflow-hidden"
    >
      {/* Décorations de fond */}
      <div
        className="absolute top-0 right-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-72 h-72 bg-rose-500/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/4"
        aria-hidden="true"
      />

      <div className="relative max-w-[1280px] mx-auto px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-rose-400 mb-4">
          Prête à rejoindre BWT ?
        </p>
        <h2
          id="cta-title"
          className="font-display text-3xl sm:text-5xl font-extrabold text-white mb-6 leading-tight"
        >
          Votre place est{" "}
          <span className="text-rose-400">ici.</span>
        </h2>
        <p className="text-white/55 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Rejoignez des centaines de femmes béninoises qui font avancer la tech.
          Votre profil, votre réseau, vos opportunités — tout commence ici.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button as="a" href="/rejoindre" variant="primary" size="xl">
            Soumettre ma candidature
          </Button>
          <Button as="a" href="/membres" variant="ghost" size="xl" className="text-white hover:bg-white/10">
            Découvrir la communauté
          </Button>
        </div>
      </div>
    </section>
  );
}

// ── Page principale ───────────────────────────────────────────

export default async function HomePage() {
  return (
    <>
      {/* ── HERO ──────────────────────────────────────────── */}
      <section
        aria-labelledby="hero-title"
        className="relative min-h-[85vh] flex items-center bg-charcoal-900 overflow-hidden"
      >
        {/* Dégradé de fond */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-charcoal-900 via-[#2a2920] to-[#1a1912]"
          aria-hidden="true"
        />
        {/* Accent rose */}
        <div
          className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-rose-500/8 rounded-full blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-rose-500/5 rounded-full blur-2xl"
          aria-hidden="true"
        />

        <div className="relative max-w-[1280px] mx-auto px-6 py-20 lg:py-32 w-full">
          <div className="max-w-2xl">
            {/* Chip */}
            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-rose-500/15 border border-rose-500/25 rounded-full text-xs font-semibold text-rose-400 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" aria-hidden="true" />
              Communauté ouverte aux candidatures
            </span>

            {/* Titre */}
            <h1
              id="hero-title"
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] tracking-tight mb-6"
            >
              Beninese
              <br />
              Women{" "}
              <span className="text-rose-400">In Tech</span>
            </h1>

            {/* Sous-titre */}
            <p className="text-xl text-white/60 leading-relaxed mb-10 max-w-lg">
              Visibilité, réseau et opportunités pour les femmes
              béninoises qui façonnent la technologie de demain.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button as="a" href="/rejoindre" variant="primary" size="xl">
                Rejoindre BWT
              </Button>
              <Button
                as="a"
                href="/membres"
                variant="ghost"
                size="xl"
                className="text-white hover:bg-white/10"
              >
                Découvrir la communauté
              </Button>
            </div>

            {/* Stats */}
            <Suspense
              fallback={
                <div className="mt-12 h-16 max-w-lg" aria-hidden="true" />
              }
            >
              <HeroStats />
            </Suspense>
          </div>
        </div>
      </section>

      {/* ── 3 PILIERS ─────────────────────────────────────── */}
      <PilarsSection />

      {/* ── MEMBRES EN VEDETTE ────────────────────────────── */}
      <Suspense
        fallback={
          <section className="py-20 bg-white">
            <div className="max-w-[1280px] mx-auto px-6">
              <div className="h-10 w-48 bg-neutral-200 rounded animate-pulse mb-10" />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {[1, 2, 3].map((i) => <MemberCardSkeleton key={i} />)}
              </div>
            </div>
          </section>
        }
      >
        <FeaturedMembersSection />
      </Suspense>

      {/* ── DERNIÈRES OPPORTUNITÉS ────────────────────────── */}
      <Suspense
        fallback={
          <section className="py-20 bg-neutral-50">
            <div className="max-w-[1280px] mx-auto px-6">
              <div className="h-10 w-64 bg-neutral-200 rounded animate-pulse mb-10" />
              <div className="flex flex-col gap-4">
                {[1, 2, 3].map((i) => <OpportunityCardSkeleton key={i} />)}
              </div>
            </div>
          </section>
        }
      >
        <RecentOpportunitiesSection />
      </Suspense>

      {/* ── PROCHAIN ÉVÉNEMENT ────────────────────────────── */}
      <Suspense fallback={null}>
        <NextEventSection />
      </Suspense>

      {/* ── PARTENAIRES ───────────────────────────────────── */}
      <Suspense fallback={null}>
        <PartnersSection />
      </Suspense>

      {/* ── CTA FINAL ─────────────────────────────────────── */}
      <CtaSection />
    </>
  );
}
