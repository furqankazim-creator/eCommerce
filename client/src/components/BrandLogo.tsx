export function BrandLogo({
  variant = 'dark',
  size = 32,
}: {
  variant?: 'dark' | 'light';
  size?: number;
}) {
  const bg = variant === 'dark' ? '#0E0E0E' : '#C8F558';
  const primary = variant === 'dark' ? '#FFFFFF' : '#0E0E0E';
  const accent = variant === 'dark' ? '#C8F558' : '#0E0E0E';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="40" height="40" rx="11" fill={bg} />
      {/* Subtle commerce bag handle arc at top */}
      <path
        d="M15.5 11.5C15.5 8.8 17.5 7 20 7C22.5 7 24.5 8.8 24.5 11.5"
        stroke={accent}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Sharp geometric E */}
      <path
        d="M10.5 14.5H19.5M10.5 21.5H17.5M10.5 28.5H19.5M10.5 14.5V28.5"
        stroke={primary}
        strokeWidth="2.8"
        strokeLinecap="square"
      />
      {/* Sharp geometric C */}
      <path
        d="M29.8 17.2C28.7 15.5 26.8 14.5 24.8 14.5C21.8 14.5 19.6 17.1 19.6 21.5C19.6 25.9 21.8 28.5 24.8 28.5C26.9 28.5 28.8 27.4 29.9 25.6"
        stroke={accent}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
