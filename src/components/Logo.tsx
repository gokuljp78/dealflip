export function DealFlipLogo({ size = "md" }: { size?: "sm" | "md" }) {
  const iconSize = size === "sm" ? 28 : 34;
  const textSize = size === "sm" ? "text-base" : "text-xl";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="dfGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>
        {/* Rounded tag/card base */}
        <rect width="40" height="40" rx="11" fill="url(#dfGrad)" />
        {/* Folded corner / flip accent */}
        <path
          d="M26 6H31C32.6569 6 34 7.34315 34 9V14L26 6Z"
          fill="#FFFBEB"
          fillOpacity="0.45"
        />
        {/* Price tag hole + flip arrow */}
        <circle cx="13.5" cy="13.5" r="2.6" fill="#1C1917" />
        <path
          d="M12 24.5C14.8 27.5 19.5 28.2 23.2 26.2L26.5 24.4M26.5 24.4L22.5 23.2M26.5 24.4L25.4 28.4"
          stroke="#1C1917"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M27.5 16.5C24.7 13.5 20 12.8 16.3 14.8"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      <span className={`${textSize} font-extrabold tracking-tight text-stone-900`}>
        Deal<span className="text-amber-600">Flip</span>
      </span>
    </span>
  );
}
