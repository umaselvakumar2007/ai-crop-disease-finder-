interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'w-8 h-8' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#15803D" />
      {/* Stylized leaf silhouette */}
      <path
        d="M11 29C11 18.5 18 11 29.5 10.5C29 22 21.5 29 11 29Z"
        fill="#FFFFFF"
        fillOpacity="0.96"
      />
      {/* Central vein merging into subtle AI nodes */}
      <path
        d="M11.5 28.5L23 17"
        stroke="#15803D"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M18 22L22 22.5"
        stroke="#15803D"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M19.5 20.5L19 16.5"
        stroke="#15803D"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="24" cy="16" r="2" fill="#15803D" />
      <circle cx="23.2" cy="22.6" r="1.45" fill="#16A34A" />
      <circle cx="18.9" cy="15.3" r="1.45" fill="#16A34A" />
    </svg>
  );
}
