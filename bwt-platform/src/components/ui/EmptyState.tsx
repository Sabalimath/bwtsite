import { Button } from "./Button";

type EmptyStateProps = {
  title: string;
  description?: string;
  action?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  icon?: React.ReactNode;
};

/**
 * État vide (absence de données).
 * Toujours positif, toujours avec une action proposée.
 */
export function EmptyState({
  title,
  description,
  action,
  icon,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      {icon && (
        <div className="mb-6 w-16 h-16 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-400 text-3xl">
          {icon}
        </div>
      )}

      <h3 className="font-display text-lg font-semibold text-charcoal-800 mb-2">
        {title}
      </h3>

      {description && (
        <p className="text-sm text-charcoal-400 max-w-sm mb-6 leading-relaxed">
          {description}
        </p>
      )}

      {action && (
        <>
          {action.href ? (
            <Button as="a" href={action.href} variant="primary" size="md">
              {action.label}
            </Button>
          ) : (
            <Button onClick={action.onClick} variant="primary" size="md">
              {action.label}
            </Button>
          )}
        </>
      )}
    </div>
  );
}
