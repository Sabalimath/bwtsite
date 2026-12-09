import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";

export const metadata: Metadata = {
  title: "À propos de BWT",
  description:
    "Découvrez l'histoire, la mission et l'équipe de Beninese Women In Tech — une communauté dédiée aux femmes béninoises dans la technologie.",
};

// ── Données statiques (gérées par l'admin en V2) ─────────────

const TEAM_MEMBERS = [
  {
    firstName: "Équipe",
    lastName: "BWT",
    role: "Co-fondatrice & Présidente",
    bio: "Visionnaire et moteur de BWT depuis sa création.",
    avatarUrl: null as string | null,
    linkedinUrl: null as string | null,
  },
];

const VALUES = [
  {
    icon: "◈",
    title: "Inclusivité",
    description:
      "BWT est ouverte à toutes les femmes béninoises dans la tech, quelles que soient leur spécialité, leur expérience ou leur localisation.",
  },
  {
    icon: "✦",
    title: "Visibilité",
    description:
      "Nous croyons que les femmes dans la tech doivent être vues, célébrées et reconnues pour leur contribution à l'écosystème.",
  },
  {
    icon: "⟡",
    title: "Entraide",
    description:
      "La solidarité entre membres est au cœur de notre action. Nous grandissons ensemble, par le partage et la collaboration.",
  },
  {
    icon: "◉",
    title: "Excellence",
    description:
      "Nous encourageons chaque membre à donner le meilleur d'elle-même et à porter haut les standards de la tech féminine au Bénin.",
  },
  {
    icon: "◎",
    title: "Accessibilité",
    description:
      "Les ressources, opportunités et connexions offertes par BWT doivent être accessibles à toutes, sans barrière financière ou géographique.",
  },
  {
    icon: "⬡",
    title: "Impact",
    description:
      "Chaque action de BWT vise un impact mesurable : plus de femmes dans la tech, mieux formées, mieux connectées, mieux représentées.",
  },
];

const COMMITMENTS = [
  "Offrir à chaque membre un profil professionnel valorisant son parcours unique.",
  "Centraliser les opportunités pertinentes et les rendre accessibles à toutes.",
  "Créer des espaces de rencontre, d'échange et de collaboration réguliers.",
  "Rendre la communauté visible aux recruteurs, partenaires et décideurs.",
  "Protéger les données personnelles de chaque membre avec le plus grand soin.",
  "Évoluer en permanence selon les besoins exprimés par les membres.",
];

// ── Page ─────────────────────────────────────────────────────

export default function AProposPage() {
  return (
    <>
      {/* ── EN-TÊTE ───────────────────────────────────────── */}
      <section
        aria-labelledby="apropos-title"
        className="bg-charcoal-900 relative overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-gradient-to-br from-charcoal-900 via-[#2a2920] to-[#1a1912]"
          aria-hidden="true"
        />
        <div
          className="absolute top-0 right-0 w-96 h-96 bg-rose-500/8 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"
          aria-hidden="true"
        />

        <div className="relative max-w-[1280px] mx-auto px-6 py-20 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-rose-400 mb-4">
              Notre histoire
            </p>
            <h1
              id="apropos-title"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6"
            >
              À propos de{" "}
              <span className="text-rose-400">BWT</span>
            </h1>
            <p className="text-xl text-white/60 leading-relaxed max-w-lg">
              Derrière les initiales, une communauté vivante, engagée,
              et déterminée à changer la place des femmes dans la tech au Bénin.
            </p>
          </div>
        </div>
      </section>

      {/* ── NOTRE HISTOIRE ────────────────────────────────── */}
      <section aria-labelledby="histoire-title" className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-rose-500 mb-3">
                Genèse
              </p>
              <h2
                id="histoire-title"
                className="font-display text-3xl sm:text-4xl font-bold text-charcoal-900 mb-6"
              >
                Notre histoire
              </h2>
              <div className="prose prose-charcoal max-w-none space-y-4 text-charcoal-600 leading-relaxed">
                <p>
                  Beninese Women In Tech est née d'un constat simple : les femmes
                  béninoises sont présentes, actives et talentueuses dans le secteur
                  technologique — mais elles restent souvent invisibles, isolées,
                  et peu connectées entre elles.
                </p>
                <p>
                  BWT a été fondée pour changer cela. Pas avec des grandes déclarations,
                  mais avec des actions concrètes : donner à chaque femme un espace
                  pour se montrer, se connecter et progresser.
                </p>
                <p>
                  Depuis sa création, BWT s'est constituée en point de référence
                  pour les femmes béninoises qui souhaitent grandir dans la tech,
                  que ce soit en tant que développeuses, designers, data scientists,
                  entrepreneures ou passionnées du numérique.
                </p>
              </div>
            </div>

            {/* Bloc visuel */}
            <div className="relative">
              <div className="bg-gradient-to-br from-charcoal-800 to-charcoal-900 rounded-2xl overflow-hidden aspect-square flex items-center justify-center">
                <div className="text-center px-8">
                  <p className="font-display text-6xl font-extrabold text-white mb-3">
                    BWT<span className="text-rose-400">.</span>
                  </p>
                  <p className="text-white/40 text-sm">Beninese Women In Tech</p>
                </div>
              </div>
              {/* Carte flottante */}
              <div className="absolute -bottom-5 -left-5 bg-white rounded-xl shadow-3 p-5 border border-neutral-200">
                <p className="font-display text-2xl font-bold text-charcoal-900">2024</p>
                <p className="text-xs text-charcoal-400 mt-0.5">Année de fondation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MISSION ET VISION ─────────────────────────────── */}
      <section aria-labelledby="mission-title" className="py-20 bg-neutral-50">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-rose-500 mb-3">
              Ce qui nous guide
            </p>
            <h2
              id="mission-title"
              className="font-display text-3xl sm:text-4xl font-bold text-charcoal-900 mb-4"
            >
              Mission et vision
            </h2>
            <p className="text-charcoal-400 text-lg leading-relaxed">
              BWT agit sur trois dimensions complémentaires pour transformer
              durablement la place des femmes dans la tech au Bénin.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "✦",
                title: "Visibilité",
                color: "bg-rose-50 text-rose-600",
                description:
                  "Chaque membre de BWT mérite d'être connue et reconnue. Notre plateforme offre à chacune un espace professionnel pour présenter son parcours, ses compétences et ses projets — accessible à toutes, sans barrière.",
              },
              {
                icon: "⟡",
                title: "Réseau",
                color: "bg-charcoal-50 text-charcoal-600",
                description:
                  "La force d'une communauté tient à ses connexions. BWT favorise les rencontres, les échanges et les collaborations entre femmes qui partagent la même passion pour la technologie et les mêmes défis.",
              },
              {
                icon: "◎",
                title: "Opportunités",
                color: "bg-rose-50 text-rose-600",
                description:
                  "Emplois, stages, formations, bourses, hackathons — BWT centralise toutes les opportunités pertinentes pour les femmes dans la tech et les rend accessibles à l'ensemble de la communauté.",
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="bg-white border border-neutral-200 rounded-2xl p-8"
              >
                <div className={`w-12 h-12 ${pillar.color} bg-opacity-20 rounded-xl flex items-center justify-center mb-6`}>
                  <span className={`text-xl font-bold ${pillar.color.split(" ")[1]}`} aria-hidden="true">
                    {pillar.icon}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-charcoal-900 mb-3">
                  {pillar.title}
                </h3>
                <p className="text-charcoal-400 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALEURS ───────────────────────────────────────── */}
      <section aria-labelledby="valeurs-title" className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-rose-500 mb-3">
              Ce en quoi nous croyons
            </p>
            <h2
              id="valeurs-title"
              className="font-display text-3xl sm:text-4xl font-bold text-charcoal-900"
            >
              Nos valeurs
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="group p-6 rounded-xl border border-neutral-200 hover:border-rose-200 hover:bg-rose-50/20 transition-all duration-200"
              >
                <span
                  className="inline-block text-rose-500 text-2xl mb-4"
                  aria-hidden="true"
                >
                  {value.icon}
                </span>
                <h3 className="font-display text-lg font-bold text-charcoal-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-charcoal-400 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ÉQUIPE ────────────────────────────────────────── */}
      <section
        id="equipe"
        aria-labelledby="equipe-title"
        className="py-20 bg-neutral-50 scroll-mt-16"
      >
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-rose-500 mb-3">
              Derrière BWT
            </p>
            <h2
              id="equipe-title"
              className="font-display text-3xl sm:text-4xl font-bold text-charcoal-900"
            >
              L'équipe
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {TEAM_MEMBERS.map((member, idx) => (
              <div
                key={idx}
                className="bg-white border border-neutral-200 rounded-2xl p-8 flex flex-col items-center text-center w-72"
              >
                <Avatar
                  src={member.avatarUrl}
                  firstName={member.firstName}
                  lastName={member.lastName}
                  size="xl"
                  className="mb-5"
                />
                <p className="font-display text-lg font-bold text-charcoal-900 mb-0.5">
                  {member.firstName} {member.lastName}
                </p>
                <p className="text-sm text-rose-600 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-sm text-charcoal-400 leading-relaxed">
                  {member.bio}
                </p>
                {member.linkedinUrl && (
                  <a
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 text-xs text-charcoal-400 hover:text-rose-600 transition-colors font-medium"
                  >
                    LinkedIn →
                  </a>
                )}
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-charcoal-400 mt-8">
            Les profils de l'équipe seront mis à jour prochainement.
          </p>
        </div>
      </section>

      {/* ── NOS ENGAGEMENTS ───────────────────────────────── */}
      <section aria-labelledby="engagements-title" className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-rose-500 mb-3">
                Notre promesse
              </p>
              <h2
                id="engagements-title"
                className="font-display text-3xl sm:text-4xl font-bold text-charcoal-900 mb-6"
              >
                Nos engagements
              </h2>
              <p className="text-charcoal-400 leading-relaxed mb-8">
                En rejoignant BWT, vous intégrez une communauté qui prend des
                engagements concrets envers chacune de ses membres.
              </p>

              <ul className="space-y-4">
                {COMMITMENTS.map((commitment, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span
                      className="mt-0.5 w-5 h-5 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center flex-shrink-0 text-xs font-bold"
                      aria-hidden="true"
                    >
                      ✓
                    </span>
                    <span className="text-sm text-charcoal-600 leading-relaxed">
                      {commitment}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA lateral */}
            <div className="bg-charcoal-900 rounded-2xl p-10 relative overflow-hidden">
              <div
                className="absolute top-0 right-0 w-48 h-48 bg-rose-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"
                aria-hidden="true"
              />
              <div className="relative">
                <p className="font-display text-2xl font-bold text-white mb-4">
                  Prête à faire partie
                  <br />
                  de <span className="text-rose-400">l'aventure</span> ?
                </p>
                <p className="text-white/50 text-sm leading-relaxed mb-8">
                  Rejoignez BWT et intégrez une communauté qui vous ressemble,
                  qui vous soutient et qui vous propulse.
                </p>
                <Button as="a" href="/rejoindre" variant="primary" size="lg">
                  Soumettre ma candidature
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
