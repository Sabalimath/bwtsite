"use client";

type PasswordStrengthProps = {
  password: string;
};

type StrengthLevel = {
  score: number;
  label: string;
  color: string;
  barColor: string;
};

function getStrength(password: string): StrengthLevel {
  let score = 0;
  if (password.length >= 8)  score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) return { score, label: "Très faible", color: "text-error-700",   barColor: "bg-error-500" };
  if (score === 2) return { score, label: "Faible",      color: "text-warning-700", barColor: "bg-warning-500" };
  if (score === 3) return { score, label: "Moyen",       color: "text-warning-700", barColor: "bg-warning-500" };
  if (score === 4) return { score, label: "Fort",        color: "text-success-700", barColor: "bg-success-500" };
  return               { score, label: "Très fort",   color: "text-success-700", barColor: "bg-success-600" };
}

/**
 * Indicateur visuel de force du mot de passe.
 */
export function PasswordStrength({ password }: PasswordStrengthProps) {
  if (!password) return null;

  const strength = getStrength(password);
  const bars = 5;

  return (
    <div className="mt-2 space-y-1.5">
      <div className="flex gap-1" role="presentation" aria-hidden="true">
        {Array.from({ length: bars }).map((_, i) => (
          <div
            key={i}
            className={[
              "h-1 flex-1 rounded-full transition-colors duration-300",
              i < strength.score ? strength.barColor : "bg-neutral-200",
            ].join(" ")}
          />
        ))}
      </div>
      <p className={`text-xs font-medium ${strength.color}`}>
        Force : {strength.label}
      </p>
      {strength.score < 4 && (
        <ul className="text-xs text-charcoal-400 space-y-0.5 list-disc list-inside">
          {password.length < 8    && <li>Au moins 8 caractères</li>}
          {!/[A-Z]/.test(password) && <li>Au moins une majuscule</li>}
          {!/[a-z]/.test(password) && <li>Au moins une minuscule</li>}
          {!/[0-9]/.test(password) && <li>Au moins un chiffre</li>}
        </ul>
      )}
    </div>
  );
}
