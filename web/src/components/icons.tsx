// Hand-drawn style icons, all on a 24px grid with a 2px ink stroke.
type P = { className?: string }
const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }

export const Sun = ({ className }: P) => (
  <svg {...base} className={className}><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" /></svg>
)
export const Moon = ({ className }: P) => (
  <svg {...base} className={className}><path d="M20 14.6A8.4 8.4 0 0 1 9.4 4a8.4 8.4 0 1 0 10.6 10.6Z" /></svg>
)
export const Globe = ({ className }: P) => (
  <svg {...base} className={className} width="18" height="18"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3Z" /></svg>
)
export const Download = ({ className }: P) => (
  <svg {...base} className={className} width="20" height="20"><path d="M12 3.5v11M7 10l5 5 5-5M4.5 19.5h15" /></svg>
)
export const Play = ({ className }: P) => (
  <svg {...base} className={className} width="20" height="20"><circle cx="12" cy="12" r="9" /><path d="m10 8.6 5.2 3.4-5.2 3.4Z" fill="currentColor" /></svg>
)
export const Arrow = ({ className }: P) => (
  <svg {...base} className={className} width="18" height="18"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)
export const Close = ({ className }: P) => (
  <svg {...base} className={className} width="20" height="20"><path d="M6 6l12 12M18 6 6 18" /></svg>
)
export const Yes = ({ className }: P) => (
  <svg {...base} className={className} strokeWidth={2.4}><circle cx="12" cy="12" r="9.5" fill="#fbf8f1" /><path d="m7.5 12.3 3 3 6-6.6" /></svg>
)
export const No = ({ className }: P) => (
  <svg {...base} className={className} strokeWidth={2.4}><circle cx="12" cy="12" r="9.5" fill="#fbf8f1" /><path d="M12 7.5v5.5M12 16.4v.1" /></svg>
)
export const Gauge = ({ className }: P) => (
  <svg {...base} className={className}><path d="M4 17a8 8 0 1 1 16 0" /><path d="m12 17 4.5-5.5" /><path d="M3 20.5h18" /></svg>
)
export const Fingerprint = ({ className }: P) => (
  <svg {...base} className={className}><path d="M7.5 5.2A8 8 0 0 1 20 12v1.5M4 9.5A8 8 0 0 0 4 12v3" /><path d="M8 20c.7-2 1-4.2 1-6.5a3 3 0 0 1 6 0v1.3" /><path d="M12 13.5c0 3-.6 5.4-1.7 7.5M15 17.5c-.3 1.3-.7 2.5-1.2 3.5M18.6 17c.3-1 .4-2.1.4-3.2" /></svg>
)
export const Chain = ({ className }: P) => (
  <svg {...base} className={className}><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2" /><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2" /></svg>
)
export const External = ({ className }: P) => (
  <svg {...base} className={className} width="14" height="14"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>
)

export const Logo = ({ className }: P) => (
  <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
    <circle cx="100" cy="108" r="78" fill="#16120E" />
    <circle cx="96" cy="100" r="78" fill="#FFC233" stroke="#16120E" strokeWidth="9" />
    <circle cx="96" cy="100" r="56" fill="none" stroke="#16120E" strokeWidth="5" strokeDasharray="2 11" strokeLinecap="round" />
    <path d="M70 128 C70 142 122 144 122 120 C122 98 72 104 72 82 C72 60 120 62 120 74" fill="none" stroke="#16120E" strokeWidth="15" strokeLinecap="round" />
    <g transform="rotate(-38 140 60)">
      <path d="M118 22 L170 30 L166 40 L114 34 Z" fill="#FF5B24" stroke="#16120E" strokeWidth="6" strokeLinejoin="round" />
      <path d="M114 48 L176 56 L172 66 L110 60 Z" fill="#FF5B24" stroke="#16120E" strokeWidth="6" strokeLinejoin="round" />
      <path d="M116 74 L168 82 L164 92 L112 86 Z" fill="#FF5B24" stroke="#16120E" strokeWidth="6" strokeLinejoin="round" />
    </g>
  </svg>
)

// Step glyphs for "How it works", 64px, two-tone.
export const StepLook = () => (
  <svg viewBox="0 0 64 64" className="glyph" aria-hidden="true">
    <rect x="14" y="4" width="36" height="56" rx="8" fill="#2C45FF" stroke="currentColor" strokeWidth="3" />
    <rect x="19" y="11" width="26" height="40" rx="3" fill="#8FD8FF" stroke="currentColor" strokeWidth="2.5" />
    <circle cx="27" cy="24" r="6" fill="#FFC233" stroke="currentColor" strokeWidth="2.5" />
    <circle cx="38" cy="38" r="4.5" fill="#FFC233" stroke="currentColor" strokeWidth="2.5" />
    <path d="M6 22c-2 6-2 14 0 20M58 22c2 6 2 14 0 20" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
)
export const StepFight = () => (
  <svg viewBox="0 0 64 64" className="glyph" aria-hidden="true">
    <path d="M14 50 44 20l6-12 -12 6L8 44Z" fill="#FF5B24" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    <path d="M10 40l14 14M6 52l6 6" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M46 40l8 8M52 34l8 2M40 48l2 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
)
export const StepSign = () => (
  <svg viewBox="0 0 64 64" className="glyph" aria-hidden="true">
    <rect x="6" y="10" width="40" height="46" rx="4" fill="#FBF8F1" stroke="currentColor" strokeWidth="3" />
    <path d="M13 22h26M13 30h18M12 46c4-6 6-6 8-1s5 4 8-1" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" fill="none" />
    <path d="m40 46 16-26 5 3-16 26-7 3Z" fill="#FFC233" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
  </svg>
)
export const StepKeep = () => (
  <svg viewBox="0 0 64 64" className="glyph" aria-hidden="true">
    <path d="M6 20h46a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6Z" fill="#19C59A" stroke="currentColor" strokeWidth="3" />
    <path d="M6 20l34-12 4 12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    <rect x="40" y="31" width="18" height="12" rx="3" fill="#FBF8F1" stroke="currentColor" strokeWidth="3" />
    <circle cx="46" cy="37" r="2.4" fill="currentColor" />
  </svg>
)
