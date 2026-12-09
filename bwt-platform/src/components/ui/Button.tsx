import { type ButtonHTMLAttributes, type AnchorHTMLAttributes, forwardRef } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "dark" | "destructive";
type ButtonSize    = "sm" | "md" | "lg" | "xl";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-rose-500 text-white border border-rose-500 hover:bg-rose-600 hover:border-rose-600 active:bg-rose-700 disabled:bg-neutral-200 disabled:border-neutral-200 disabled:text-charcoal-200 disabled:cursor-not-allowed",
  secondary:
    "bg-transparent text-rose-600 border border-rose-500 hover:bg-rose-50 hover:border-rose-600 active:bg-rose-100 disabled:border-neutral-300 disabled:text-charcoal-200 disabled:cursor-not-allowed",
  ghost:
    "bg-transparent text-charcoal-800 border border-transparent hover:bg-neutral-100 active:bg-neutral-200 disabled:text-charcoal-200 disabled:cursor-not-allowed",
  dark:
    "bg-charcoal-800 text-white border border-charcoal-800 hover:bg-charcoal-900 hover:border-charcoal-900 disabled:opacity-50 disabled:cursor-not-allowed",
  destructive:
    "bg-error-500 text-white border border-error-500 hover:bg-error-700 hover:border-error-700 disabled:opacity-50 disabled:cursor-not-allowed",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-8  px-3 text-[13px] rounded-md",
  md: "h-10 px-4 text-[14px] rounded-md",
  lg: "h-12 px-5 text-[14px] rounded-md",
  xl: "h-14 px-6 text-[16px] rounded-md",
};

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  fullWidth?: boolean;
};

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: "button";
  };

type AnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: "a";
    href: string;
  };

type Props = ButtonProps | AnchorProps;

/**
 * Composant Button BWT.
 * Supporte toutes les variantes du Design System.
 * Peut être rendu comme <button> ou <a> via la prop `as`.
 */
export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, Props>(
  function Button(props, ref) {
    const {
      variant = "primary",
      size = "md",
      isLoading = false,
      fullWidth = false,
      className = "",
      children,
      ...rest
    } = props;

    const baseClasses = [
      "inline-flex items-center justify-center gap-2",
      "font-medium font-body",
      "transition-colors duration-150",
      "focus-visible:outline-2 focus-visible:outline-rose-500 focus-visible:outline-offset-2",
      VARIANT_CLASSES[variant],
      SIZE_CLASSES[size],
      fullWidth ? "w-full" : "",
      isLoading ? "opacity-70 pointer-events-none" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const content = isLoading ? (
      <>
        <span
          className="inline-block h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin"
          aria-hidden="true"
        />
        <span className="sr-only">Chargement…</span>
        {children}
      </>
    ) : (
      children
    );

    if ("as" in props && props.as === "a") {
      const { as: _, ...anchorRest } = rest as AnchorProps;
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          className={baseClasses}
          {...anchorRest}
        >
          {content}
        </a>
      );
    }

    const { as: _, ...buttonRest } = rest as ButtonProps;
    void _; // unused

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={baseClasses}
        disabled={(rest as ButtonHTMLAttributes<HTMLButtonElement>).disabled ?? isLoading}
        {...(buttonRest as ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {content}
      </button>
    );
  },
);

Button.displayName = "Button";
