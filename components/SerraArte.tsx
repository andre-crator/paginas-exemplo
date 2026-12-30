// Ilustração da serra com neblina, feita em SVG (sem fotos).
export default function SerraArte({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3d9b1" />
          <stop offset=".55" stopColor="#c9d6cf" />
          <stop offset="1" stopColor="#8fb0a2" />
        </linearGradient>
        <linearGradient id="nevoa" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity=".75" />
        </linearGradient>
      </defs>
      <rect width="1200" height="600" fill="url(#ceu)" />
      <circle cx="880" cy="170" r="70" fill="#f6c983" opacity=".9" />
      <path d="M0 330 140 220l120 70 160-150 170 140 130-90 190 120 140-80 150 100v370H0Z" fill="#7fa595" />
      <rect y="300" width="1200" height="120" fill="url(#nevoa)" />
      <path d="M0 410 180 300l150 90 200-140 160 130 170-100 180 120 160-60v260H0Z" fill="#4f7d6c" />
      <rect y="400" width="1200" height="90" fill="url(#nevoa)" opacity=".7" />
      <path d="M0 480 220 390l170 70 210-110 210 120 190-80 200 90v120H0Z" fill="#2f5a4b" />
      <g fill="#1f3f35">
        {Array.from({ length: 26 }, (_, i) => {
          const x = i * 48 + 10;
          const h = 46 + ((i * 37) % 30);
          return <path key={i} d={`M${x} 600 L${x + 16} ${600 - h} L${x + 32} 600Z`} />;
        })}
      </g>
      <g transform="translate(560 470)">
        <path d="M0 40 46 6l46 34v40H0Z" fill="#f4ede0" />
        <path d="M-8 44 46 0l54 44" fill="none" stroke="#8c4a2f" strokeWidth="8" strokeLinejoin="round" />
        <rect x="18" y="50" width="16" height="16" fill="#f6c983" />
        <rect x="58" y="50" width="16" height="16" fill="#f6c983" />
        <rect x="38" y="58" width="16" height="22" fill="#8c4a2f" />
      </g>
    </svg>
  );
}
