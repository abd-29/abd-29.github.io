export function Orbit() {
  return (
    <svg className="orbit" viewBox="0 0 1600 800" preserveAspectRatio="none" aria-hidden="true">
<defs>
      <linearGradient id="solar" x2="0" y2="1">
      <stop stopColor="#477bd6" />
      <stop offset="1" stopColor="#163d86" /></linearGradient>
      <linearGradient id="metal">
      <stop stopColor="#e8eef8" />
      <stop offset=".55" stopColor="#a9b8cf" />
      <stop offset="1" stopColor="#63758e" /></linearGradient>
      <radialGradient id="halo">
      <stop stopColor="#7faaff" stopOpacity=".22" />
      <stop offset="1" stopColor="#7faaff" stopOpacity="0" /></radialGradient></defs>
<path id="flight" d="M -100 205 C 300 -15 1100 -15 1700 205" fill="none" stroke="#7c9fe8" strokeOpacity=".30" strokeWidth="1.5" />
<g>
      <animateMotion dur="30s" repeatCount="indefinite" rotate="auto" path="M -100 205 C 300 -15 1100 -15 1700 205" />
      <g transform="rotate(12)">
      <circle r="85" fill="url(#halo)" />
      <g className="signal" fill="none" stroke="#477df2" strokeWidth="1.7">
      <path d="M-10 22 Q0 32 10 22" />
      <path d="M-19 30 Q0 49 19 30" />
      <path d="M-28 38 Q0 65 28 38" /></g>
      <path d="M-21 0H21" stroke="#697c99" strokeWidth="5" />
      <g fill="url(#solar)" stroke="#9ab8e9" strokeWidth=".8">
      <rect x="-65" y="-15" width="45" height="30" rx="1" />
      <rect x="20" y="-15" width="45" height="30" rx="1" /></g>
      <path d="M-50 -15V15M-35 -15V15M35 -15V15M50 -15V15M-65 -5H-20M-65 5H-20M20 -5H65M20 5H65" stroke="#a8c8ff" strokeOpacity=".8" strokeWidth=".65" />
      <rect x="-15" y="-19" width="30" height="38" rx="4" fill="url(#metal)" stroke="#65758e" />
      <path d="M-15 -13H15M-15 12H15" stroke="#52647e" />
      <rect x="-8" y="-9" width="16" height="17" rx="2" fill="#dbe4f0" stroke="#899ab3" />
      <circle cx="0" cy="-2" r="3" fill="#315ca0" />
      <path d="M0 -19V-30M-5 -30H5" stroke="#65758e" strokeWidth="2" />
      <ellipse cy="19" rx="10" ry="4" fill="#c9d6e8" stroke="#65758e" /></g></g></svg>
  );
}
