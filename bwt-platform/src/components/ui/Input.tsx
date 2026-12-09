import { forwardRef, type InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  hint?: string;
  required?: boolean;
};

/**
 * Champ de formulaire BWT.
 * Gère les états : repos, focus (rose), erreur, désactivé.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, hint, required, className = "", id, ...props },
  ref,
) {
  const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-charcoal-800"
        >
          {label}
          {required && (
            <span className="text-rose-500 ml-1" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={
          error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
        }
        required={required}
        className={[
          "h-11 w-full px-3.5",
          "rounded-md border bg-white",
          "text-sm text-charcoal-800 placeholder:text-charcoal-200",
          "transition-colors duration-150",
          "focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500",
          "disabled:bg-neutral-100 disabled:text-charcoal-200 disabled:cursor-not-allowed",
          error
            ? "border-error-500 bg-error-50 focus:border-error-500 focus:ring-error-500/20"
            : "border-neutral-300",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      />

      {error && (
        <p
          id={`${inputId}-error`}
          className="text-xs text-error-700 flex items-center gap-1"
          role="alert"
        >
          <span aria-hidden="true">✗</span>
          {error}
        </p>
      )}

      {!error && hint && (
        <p id={`${inputId}-hint`} className="text-xs text-charcoal-400">
          {hint}
        </p>
      )}
    </div>
  );
});

Input.displayName = "Input";
