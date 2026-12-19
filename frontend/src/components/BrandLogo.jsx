export function BrandShieldSvg({ size = 28 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M14 2.5L4.5 6.5V13.8C4.5 19.6 8.55 24.95 14 26.5C19.45 24.95 23.5 19.6 23.5 13.8V6.5L14 2.5Z"
        stroke="#38BDF8"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M10.2 20.5L12.6 10.5M17.8 20.5L15.4 10.5"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M14 11.5V14M14 16.5V19"
        stroke="#38BDF8"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="14" cy="7.5" r="1.5" fill="#2878F0" stroke="#38BDF8" strokeWidth="1" />
    </svg>
  );
}

export function BrandLogo({ variant = 'header' }) {
  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`${
          variant === 'landing' ? 'w-9 h-9' : 'w-8 h-8'
        } rounded bg-surface-navy flex items-center justify-center text-electric-blue shrink-0`}
      >
        <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
          shield_with_heart
        </span>
      </div>
      <div className="flex flex-col">
        <span className="font-headline text-title-md text-on-surface leading-none">VERAX</span>
        <span className="font-label text-label-sm text-secondary leading-none mt-1">
          RoadGuard AI
        </span>
      </div>
    </div>
  );
}
