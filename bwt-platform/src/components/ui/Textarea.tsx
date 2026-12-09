import { forwardRef, type TextareaHTMLAttributes } from "react";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  maxLength?: number;
  currentLength?: number;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    {
      label,
      error,
      hint,
      required,
      maxLength,
      currentLength,
      className = "",
      id,
      ...props
    },
    ref,
  ) {
    const inputId =
      id ?? (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <div className="flex items-center justify-between">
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
            {maxLength && currentLength !== undefined && (
              <span className="text-xs text-charcoal-400">
                {currentLength}/{maxLength}
              </span>
            )}
          </div>
        )}

        <textarea
          ref={ref}
          id={inputId}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={
            error
              ? `${inputId}-error`
              : hint
                ? `${inputId}-hint`
                : undefined
          }
          required={required}
          maxLength={maxLength}
          className={[
            "min-h-[100px] w-full px-3.5 py-3",
            "rounded-md border bg-white",
            "text-sm text-charcoal-800 placeholder:text-charcoal-200",
            "resize-y transition-colors duration-150",
            "focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500",
            "disabled:bg-neutral-100 disabled:text-charcoal-200 disabled:cursor-not-allowed",
            error
              ? "border-error-500 bg-error-50"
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
  },
);

Textarea.displayName = "Textarea";
