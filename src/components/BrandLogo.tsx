export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={compact ? 32 : 38}
        height={compact ? 32 : 38}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_4px_14px_rgba(37,140,255,0.45)]"
      >
        <defs>
          <linearGradient id="hubPlayBg" x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#35a7ff" />
            <stop offset="55%" stopColor="#1463eb" />
            <stop offset="100%" stopColor="#093aa6" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#hubPlayBg)" stroke="#7ac4ff" strokeOpacity="0.45" strokeWidth="1.2" />
        <path
          d="M15.5 12.2C15.5 11.2 16.6 10.6 17.5 11.1L28.8 18.4C29.6 18.9 29.6 20.1 28.8 20.6L17.5 27.9C16.6 28.4 15.5 27.8 15.5 26.8V12.2Z"
          fill="#ffffff"
        />
      </svg>
      <span className={`font-extrabold tracking-tight leading-none ${compact ? 'text-[17px]' : 'text-[20px] sm:text-[22px]'}`}>
        <span className="bg-gradient-to-r from-[#288cff] to-[#1769f5] bg-clip-text text-transparent">
          USA
        </span>{' '}
        <span className="text-white">IPTV</span>
        <span className="bg-gradient-to-r from-[#4bc4ff] to-[#258cff] bg-clip-text text-transparent">
          HUB
        </span>
      </span>
    </span>
  );
}
