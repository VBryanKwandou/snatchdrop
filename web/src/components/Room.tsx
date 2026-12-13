// The drawn room the coins float in when there is no camera. Warm dusk light, ink outlines.
export function Room() {
  return (
    <svg viewBox="0 0 400 820" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff7a3d" />
          <stop offset="1" stopColor="#ffc233" />
        </linearGradient>
        <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.3" fill="#16120e" opacity=".35" />
        </pattern>
      </defs>
      <rect width="400" height="820" fill="#3d362c" />
      <rect width="400" height="560" fill="url(#dots)" />
      {/* window */}
      <rect x="214" y="120" width="150" height="196" rx="6" fill="url(#sky)" stroke="#16120e" strokeWidth="8" />
      <circle cx="300" cy="262" r="34" fill="#fff4d6" opacity=".9" />
      <path d="M214 218h150M289 120v196" stroke="#16120e" strokeWidth="7" />
      <path d="M204 326h170" stroke="#16120e" strokeWidth="10" strokeLinecap="round" />
      {/* shelf with books */}
      <path d="M26 360h150" stroke="#16120e" strokeWidth="8" strokeLinecap="round" />
      <rect x="40" y="304" width="18" height="52" fill="#2c45ff" stroke="#16120e" strokeWidth="4" />
      <rect x="60" y="314" width="14" height="42" fill="#19c59a" stroke="#16120e" strokeWidth="4" />
      <rect x="76" y="296" width="20" height="60" fill="#ff5b24" stroke="#16120e" strokeWidth="4" />
      <path d="M104 356l16-50 14 4-16 50Z" fill="#ffc233" stroke="#16120e" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="154" cy="340" r="16" fill="#8fd8ff" stroke="#16120e" strokeWidth="4" />
      {/* lamp */}
      <path d="M58 560V440" stroke="#16120e" strokeWidth="7" />
      <path d="M30 440h56l-12-46H42Z" fill="#ffc233" stroke="#16120e" strokeWidth="6" strokeLinejoin="round" />
      <ellipse cx="58" cy="562" rx="26" ry="7" fill="#16120e" />
      {/* floor */}
      <path d="M0 556h400v264H0Z" fill="#2b2620" />
      <path d="M0 556h400" stroke="#16120e" strokeWidth="8" />
      <path d="M200 556 -60 820M200 556 60 820M200 556 200 820M200 556 340 820M200 556 460 820M0 640h400M0 730h400" stroke="#16120e" strokeWidth="3" opacity=".6" />
      {/* rug */}
      <ellipse cx="210" cy="700" rx="150" ry="52" fill="#b8321a" stroke="#16120e" strokeWidth="6" />
      <ellipse cx="210" cy="700" rx="104" ry="32" fill="none" stroke="#ffc233" strokeWidth="4" strokeDasharray="3 10" strokeLinecap="round" />
      {/* plant */}
      <path d="M330 556c-10-40-40-60-60-62 20 18 28 40 30 62M338 556c0-50 24-82 48-92-12 24-22 60-20 92M334 556c-6-60-2-96 10-120" fill="#19c59a" stroke="#16120e" strokeWidth="5" strokeLinejoin="round" />
      <path d="M306 556h60l-8 52h-44Z" fill="#ff5b24" stroke="#16120e" strokeWidth="6" strokeLinejoin="round" />
      {/* couch */}
      <path d="M-20 600h150a16 16 0 0 1 16 16v52H-20Z" fill="#2c45ff" stroke="#16120e" strokeWidth="6" strokeLinejoin="round" />
      <path d="M-20 560h120a14 14 0 0 1 14 14v26H-20Z" fill="#3a55ff" stroke="#16120e" strokeWidth="6" strokeLinejoin="round" />
    </svg>
  )
}

// Viewfinder corners so the room reads as a camera view.
export function Viewfinder() {
  return (
    <svg className="finder" viewBox="0 0 100 200" preserveAspectRatio="none" aria-hidden="true">
      <path d="M6 16V8h8M86 8h8v8M94 184v8h-8M14 192H6v-8" fill="none" stroke="#f2ecdf" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
