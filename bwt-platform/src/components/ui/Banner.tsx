import type { ReactNode } from "react";
import { Button } from "./Button";

type BannerVariant = "info" | "warning" | "error" | "success";

const VARIANT_CLASSES: Record<
  BannerVariant,
  { wrapper: string; icon: string; text: string }
> = {
  info:    { wrapper: "bg-info-50 border-info-500",    icon: "ℹ", text: "text-info-700" },
  warning: { wrapper: "bg-warning-50 border-warning-500", icon: "⚠", text: "text-warning-700" },
  error:   { wrapper: "bg-error-50 border-error-500",  icon: "✗", text: "text-error-700" },
  success: { wrapper: "bg-success-50 border-success-500", icon: "✓", text: "text-success-700" },
};

type BannerProps = {
  variant?: BannerVariant;
  title?: string;
  children: ReactNode;
  action?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  onDismiss?: () => void;
  className?: string;
};

/**
 * Bannière contextuelle inline.
 * Usage : profil incomplet, opportunité expirée, accès refusé.
 */
export function Banner({
  variant = "info",
  title,
  children,
  action,
  onDismiss,
  className = "",
}: BannerProps) {
  const { wrapper, icon, text } = VARIANT_CLASSES[variant];

  return (
    <div
      role="alert"
      className={[
        "flex gap-4 p-4",
        "rounded-md border border-l-4",
        wrapper,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span className={`flex-shrink-0 text-base ${text}`} aria-hidden="true">
        {icon}
      </span>

      <div className="flex-1 min-w-0">
        {title && (
          <p className={`text-sm font-semibold mb-1 ${text}`}>{title}</p>
        )}
        <div className={`text-sm ${text} opacity-90`}>{children}</div>

        {action && (
          <div className="mt-3">
            {action.href ? (
              <Button as="a" href={action.href} variant="ghost" size="sm"
                className={`!px-0 !font-semibold underline ${text}`}
              >
                {action.label} →
              </Button>
            ) : (
              <button
                onClick={action.onClick}
                className={`text-sm font-semibold underline ${text}`}
              >
                {action.label} →
              </button>
            )}
          </div>
        )}
      </div>

      {onDismiss && (
        <button
          onClick={onDismiss}
          className={`flex-shrink-0 text-lg leading-none ${text} opacity-60 hover:opacity-100 transition-opacity`}
          aria-label="Fermer"
        >
          ✕
        </button>
      )}
    </div>
  );
}
