interface BrandLogoProps {
  variant?: 'default' | 'footer';
  size?: number;
  className?: string;
}

/**
 * Beauty-medical emblem for Nudra Clinic:
 * A graceful central lotus petal / serum droplet framed by two symmetrical
 * botanical leaves — evoking skin radiance, harmony, and clinical precision.
 */
export function BrandLogo({ variant = 'default', size = 32, className = '' }: BrandLogoProps) {
  const isFooter = variant === 'footer';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      className={`shrink-0 ${className}`.trim()}
      aria-hidden="true"
    >
      {/* Left embracing petal */}
      <path
        d="M17.2 28.5C11.2 26.8 6.8 21.8 6.5 14.8C11.8 15.6 15.5 19.6 17.2 25.4V28.5Z"
        className={
          isFooter
            ? 'fill-[#2FB3B5]/70'
            : 'fill-[#168A8B]/65 dark:fill-[#2FB3B5]/65'
        }
      />
      {/* Right embracing petal */}
      <path
        d="M18.8 28.5C24.8 26.8 29.2 21.8 29.5 14.8C24.2 15.6 20.5 19.6 18.8 25.4V28.5Z"
        className={
          isFooter
            ? 'fill-[#2FB3B5]/70'
            : 'fill-[#168A8B]/65 dark:fill-[#2FB3B5]/65'
        }
      />
      {/* Central luminous lotus droplet */}
      <path
        d="M18 4.5C18 4.5 11.5 12.2 11.5 19.2C11.5 23.6 14.4 27 18 28.6C21.6 27 24.5 23.6 24.5 19.2C24.5 12.2 18 4.5 18 4.5Z"
        className={
          isFooter ? 'fill-[#5CCFD1]' : 'fill-[#168A8B] dark:fill-[#2FB3B5]'
        }
      />
      {/* Subtle inner radiance facet */}
      <path
        d="M18 11.5C18 11.5 14.8 15.6 14.8 19.3C14.8 21.5 16.2 23.2 18 24.1C19.8 23.2 21.2 21.5 21.2 19.3C21.2 15.6 18 11.5 18 11.5Z"
        className={
          isFooter
            ? 'fill-[#0E4D51]/90 dark:fill-[#061012]/90'
            : 'fill-[#F5FBFB] dark:fill-[#091517]'
        }
      />
      {/* Delicate centre pearl */}
      <circle
        cx="18"
        cy="19.1"
        r="1.9"
        className={
          isFooter ? 'fill-[#9EF0F0]' : 'fill-[#168A8B] dark:fill-[#2FB3B5]'
        }
      />
      {/* Clean hairline arc base */}
      <path
        d="M11 31.2C13.2 32.3 15.5 32.8 18 32.8C20.5 32.8 22.8 32.3 25 31.2"
        strokeWidth="1.6"
        strokeLinecap="round"
        className={
          isFooter
            ? 'stroke-[#6CE0E2]/70'
            : 'stroke-[#168A8B]/55 dark:stroke-[#2FB3B5]/60'
        }
      />
    </svg>
  );
}
