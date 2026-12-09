import type { OpportunityType } from "@/types/database";
import { OPPORTUNITY_TYPE_BADGE, OPPORTUNITY_TYPE_LABELS } from "@/lib/constants/opportunity-types";

// ── Badge générique ───────────────────────────────────────────

type BadgeVariant =
  | "default"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "rose"
  | "online"
  | "presentiel";

const BADGE_VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default:    "bg-neutral-100 text-charcoal-600",
  success:    "bg-success-50 text-success-700",
  warning:    "bg-warning-50 text-warning-700",
  error:      "bg-error-50 text-error-700",
  info:       "bg-info-50 text-info-700",
  rose:       "bg-rose-50 text-rose-700",
  online:     "bg-[#E0F2FE] text-[#0369A1]",
  presentiel: "bg-[#ECFDF5] text-[#065F46]",
};

type BadgeProps = {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
};

export function Badge({
  variant = "default",
  children,
  className = "",
  dot = false,
}: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5",
        "px-2.5 py-0.5 rounded-full",
        "text-xs font-medium leading-5 whitespace-nowrap",
        BADGE_VARIANT_CLASSES[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {dot && (
        <span
          className="w-1.5 h-1.5 rounded-full bg-current"
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}

// ── Badge type d'opportunité ──────────────────────────────────

type OpportunityBadgeProps = {
  type: OpportunityType;
  className?: string;
};

export function OpportunityBadge({ type, className = "" }: OpportunityBadgeProps) {
  const { bg, text } = OPPORTUNITY_TYPE_BADGE[type];
  return (
    <span
      className={[
        "inline-flex items-center",
        "px-2.5 py-0.5 rounded-full",
        "text-xs font-medium leading-5 whitespace-nowrap",
        bg,
        text,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {OPPORTUNITY_TYPE_LABELS[type]}
    </span>
  );
}

// ── Badge disponibilité membre ────────────────────────────────

export function AvailabilityBadge({ className = "" }: { className?: string }) {
  return (
    <Badge variant="success" dot className={className}>
      Disponible
    </Badge>
  );
}

// ── Badge statut de candidature ───────────────────────────────

import type { CandidatureStatus } from "@/types/database";

const CANDIDATURE_STATUS_CONFIG: Record<
  CandidatureStatus,
  { variant: BadgeVariant; label: string }
> = {
  pending:  { variant: "warning", label: "En attente" },
  on_hold:  { variant: "info",    label: "En attente d'info" },
  approved: { variant: "success", label: "Validée" },
  rejected: { variant: "error",   label: "Rejetée" },
};

type CandidatureStatusBadgeProps = {
  status: CandidatureStatus;
  className?: string;
};

export function CandidatureStatusBadge({
  status,
  className = "",
}: CandidatureStatusBadgeProps) {
  const { variant, label } = CANDIDATURE_STATUS_CONFIG[status];
  return (
    <Badge variant={variant} className={className}>
      {label}
    </Badge>
  );
}

// ── Badge statut d'article ────────────────────────────────────

import type { ArticleStatus } from "@/types/database";

export function ArticleStatusBadge({
  status,
  className = "",
}: {
  status: ArticleStatus;
  className?: string;
}) {
  return (
    <Badge
      variant={status === "published" ? "success" : "default"}
      className={className}
    >
      {status === "published" ? "Publié" : "Brouillon"}
    </Badge>
  );
}
