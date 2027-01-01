export default function BrandLogo({ dark = false, compact = false }) {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-navy ring-1 ring-gold/45 shadow-md">
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
          <path
            d="M20 5L34 12.2L20 19.4L6 12.2L20 5Z"
            stroke="#D9A62E"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M11 16.5V25.5C11 25.5 15.2 29 20 29C24.8 29 29 25.5 29 25.5V16.5"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M33 13V24" stroke="#D9A62E" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="33" cy="25.5" r="2" fill="#D9A62E" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-tight">
          <span
            className={`font-display text-base font-extrabold tracking-tight sm:text-lg ${
              dark ? 'text-white' : 'text-navy'
            }`}
          >
            Senger Learning <span className="text-gold">Academy</span>
          </span>
          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${
              dark ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            SLA · Learn · Grow · Lead
          </span>
        </span>
      )}
    </span>
  );
}
