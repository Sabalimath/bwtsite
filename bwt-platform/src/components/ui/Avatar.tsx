import Image from "next/image";
import { getInitials } from "@/lib/utils/privacy";

type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

const SIZE_CLASSES: Record<AvatarSize, { wrapper: string; text: string }> = {
  "xs":  { wrapper: "w-6  h-6",  text: "text-[10px]" },
  "sm":  { wrapper: "w-8  h-8",  text: "text-[12px]" },
  "md":  { wrapper: "w-12 h-12", text: "text-[16px]" },
  "lg":  { wrapper: "w-20 h-20", text: "text-[24px]" },
  "xl":  { wrapper: "w-28 h-28  sm:w-[120px] sm:h-[120px]", text: "text-[36px]" },
  "2xl": { wrapper: "w-36 h-36  sm:w-[160px] sm:h-[160px]", text: "text-[48px]" },
};

const SIZE_PX: Record<AvatarSize, number> = {
  "xs":  24,
  "sm":  32,
  "md":  48,
  "lg":  80,
  "xl":  120,
  "2xl": 160,
};

type AvatarProps = {
  src?: string | null;
  firstName: string;
  lastName?: string | null;
  size?: AvatarSize;
  className?: string;
  alt?: string;
};

/**
 * Composant Avatar BWT.
 * Affiche la photo de profil si disponible,
 * sinon un avatar à initiales avec fond rose.
 */
export function Avatar({
  src,
  firstName,
  lastName,
  size = "md",
  className = "",
  alt,
}: AvatarProps) {
  const { wrapper, text } = SIZE_CLASSES[size];
  const px = SIZE_PX[size];
  const initials = getInitials(firstName, lastName);
  const altText = alt ?? `Photo de profil de ${firstName}${lastName ? ` ${lastName}` : ""}`;

  const baseClasses = [
    "relative flex items-center justify-center",
    "rounded-full overflow-hidden flex-shrink-0",
    "bg-rose-100 text-rose-600",
    "font-display font-bold select-none",
    wrapper,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (src) {
    return (
      <div className={baseClasses} role="img" aria-label={altText}>
        <Image
          src={src}
          alt={altText}
          width={px}
          height={px}
          className="w-full h-full object-cover"
          unoptimized={false}
        />
      </div>
    );
  }

  return (
    <div className={baseClasses} aria-label={altText} role="img">
      <span className={`${text} leading-none`} aria-hidden="true">
        {initials}
      </span>
    </div>
  );
}
