import type { Metadata } from "next";
import { getActivePartners } from "@/lib/queries/partners";
import { Button } from "@/components/ui/Button";
import type { PartnerType } from "@/types/database";

export const metadata: Metadata = {
  title: "Nos partenaires",
  description:
    "Découvrez les organisations et entreprises qui soutiennent BWT et la mission de Beninese Women In Tech.",
};

const PARTNER_TYPE_LABELS: Record<PartnerType, string> = {
  institutionnel: "Partenaires institutionnels",
  sponsor:        "Sponsors",
  technique:      "Partenaires techniques",
  media:          "Partenaires médias",
};

const PARTNER_TYPE_ORDER: PartnerType[] = [
  "institutionnel",
  "sponsor",
  "technique",
  "media",
];

export default async function PartenairesPage() {
  const partners = await getActivePartners();

  // Grouper par type
  const partnersByType = PARTNER_TYPE_ORDER.reduce(
    (acc, type) => {
      acc[type] = partners.filter((p) => p.type === type);
      return acc;
    },
    {} as Record<PartnerType, typeof partners>,
  );

  const hasPartners = partners.length > 0;

  return (
    <>
      {/* En-tête */}
      <section className="bg-charcoal-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal-900 via-[#2a2920] to-[#1a1912]" aria-hidden="true" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/8 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" aria-hidden="true" />

        <div className="relative max-w-[1280px] mx-auto px-6 py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-rose-400 mb-4">
              L'écosystème BWT
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-6">
              Nos <span className="text-rose-400">partenaires</span>
            </h1>
            <p className="text-xl text-white/60 leading-relaxed max-w-lg">
              BWT avance grâce à des organisations et entreprises qui partagent
              notre vision d'un secteur tech plus inclusif et représentatif.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-6 py-16">
        {!hasPartners ? (
          <div className="text-center py-20">
            <p className="text-charcoal-400">
              La liste des partenaires sera bientôt disponible.
            </p>
          </div>
        ) : (
          <div className="space-y-16">
            {PARTNER_TYPE_ORDER.map((type) => {
              const group = partnersByType[type];
              if (!group || group.length === 0) return null;

              return (
                <section key={type} aria-labelledby={`${type}-title`}>
                  <h2
                    id={`${type}-title`}
                    className="font-display text-xl font-bold text-charcoal-900 mb-8 pb-4 border-b border-neutral-200"
                  >
                    {PARTNER_TYPE_LABELS[type]}
                  </h2>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                    {group.map((partner) => (
                      <a
                        key={partner.id}
                        href={partner.website_url ?? "#"}
                        target={partner.website_url ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="group bg-white border border-neutral-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-rose-200 hover:shadow-2 transition-all duration-200"
                        aria-label={partner.name}
                      >
                        {partner.logo_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={partner.logo_url}
                            alt={partner.name}
                            className="h-16 w-auto object-contain mb-4"
                          />
                        ) : (
                          <div className="w-16 h-16 bg-neutral-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-rose-50 transition-colors">
                            <span className="font-display text-xs font-bold text-charcoal-400 text-center px-2">
                              {partner.name}
                            </span>
                          </div>
                        )}

                        <p className="font-display text-sm font-semibold text-charcoal-900 mb-1">
                          {partner.name}
                        </p>
                        {partner.description && (
                          <p className="text-xs text-charcoal-400 leading-relaxed line-clamp-2">
                            {partner.description}
                          </p>
                        )}
                      </a>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        {/* CTA partenariat */}
        <div className="mt-20 bg-neutral-50 border border-neutral-200 rounded-2xl p-10 text-center">
          <p className="font-display text-2xl font-bold text-charcoal-900 mb-3">
            Envie de rejoindre nos partenaires ?
          </p>
          <p className="text-charcoal-400 text-sm max-w-md mx-auto mb-6">
            Vous souhaitez soutenir BWT et les femmes béninoises dans la tech ?
            Contactez-nous pour discuter d'un partenariat.
          </p>
          <Button as="a" href="/contact" variant="primary" size="lg">
            Nous contacter
          </Button>
        </div>
      </div>
    </>
  );
}
