// The drawings: the laptop in the first view, the four work icons, and the glowing orb the tools flow into.
import screen from "./assets/shots/de-pos.webp";

export function Laptop() {
  return (
    <svg className="laptop" viewBox="66 270 488 310" role="img" aria-label="A laptop showing the Double Entry System">
      <defs>
        <linearGradient id="deck" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6dcff" />
          <stop offset="1" stopColor="#8f74d8" />
        </linearGradient>
        <clipPath id="scr"><rect x="132" y="296" width="356" height="208" rx="4" /></clipPath>
      </defs>
      <rect x="120" y="284" width="380" height="234" rx="14" fill="#0c0518" stroke="#a583ee" strokeWidth="1.5" />
      <image href={screen} x="132" y="296" width="356" height="208" preserveAspectRatio="xMinYMin slice" clipPath="url(#scr)" />
      <path d="M132 296h150L210 504h-78z" fill="#fff" opacity="0.07" />
      <path d="M120 518H500L540 556H80Z" fill="url(#deck)" />
      <path d="M140 523H480L497 541H123Z" fill="#3a2270" />
      <path d="M252 545H368L373 553H247Z" fill="#c9b6f5" />
      <path d="M80 556H540V561Q540 568 532 568H88Q80 568 80 561Z" fill="#6546b8" />
    </svg>
  );
}

/* Small glossy icons for the work cards, each with a star or two around it */
const SHAPES = {
  code: (
    <>
      <path d="M22 26h56a7 7 0 0 1 7 7v38a7 7 0 0 1-7 7H22a7 7 0 0 1-7-7V33a7 7 0 0 1 7-7z" fill="#3b1c86" />
      <path d="M20 20h56a7 7 0 0 1 7 7v38a7 7 0 0 1-7 7H20a7 7 0 0 1-7-7V27a7 7 0 0 1 7-7z" fill="url(#ig-v)" />
      <path d="M13 33V27a7 7 0 0 1 7-7h56a7 7 0 0 1 7 7v6z" fill="#e9dcff" />
      <path d="M38 43 28 52l10 9M58 43l10 9-10 9" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  planet: (
    <>
      <circle cx="48" cy="48" r="27" fill="url(#ig-o)" />
      <path d="M30 40q10 6 20 0t22 2M26 56q12-6 22 1t24-3" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" />
      <path d="M22 60C4 74 12 80 36 70S92 34 84 26c-3-3-10-1-18 3" fill="none" stroke="#c7a6ff" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  cap: (
    <>
      <path d="M26 48v20q22 14 44 0V48L48 60z" fill="#4c25a8" />
      <path d="M48 20 92 40 48 60 4 40z" fill="url(#ig-v)" />
      <path d="M48 20 92 40 48 46 4 40z" fill="#fff" opacity="0.22" />
      <path d="M82 45v22" stroke="#ffb27a" strokeWidth="4" strokeLinecap="round" />
      <circle cx="82" cy="71" r="6" fill="url(#ig-o)" />
    </>
  ),
  badge: (
    <>
      <path d="M32 52 24 88l24-12 24 12-8-36z" fill="#4c25a8" />
      <circle cx="48" cy="40" r="28" fill="url(#ig-v)" />
      <path d="M48 22l5.6 11.6 12.7 1.7-9.3 8.8 2.3 12.600L48 50.600l-11.3 6.1 2.3-12.6-9.3-8.8 12.7-1.700z" fill="#fff" />
    </>
  ),
};

export const WorkIcon = ({ shape }) => (
  <svg className="workicon" viewBox="-6 4 110 92" aria-hidden="true">
    <defs>
      <linearGradient id="ig-v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c49bff" /><stop offset="1" stopColor="#6a35e0" /></linearGradient>
      <linearGradient id="ig-o" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd2a1" /><stop offset="1" stopColor="#ef6a5a" /></linearGradient>
    </defs>
    {SHAPES[shape]}
    <g fill="#fff">
      <path d="M96 14l1.8 4.2 4.2 1.8-4.2 1.800L96 26l-1.8-4.2-4.2-1.8 4.2-1.800z" />
      <circle cx="2" cy="22" r="1.8" /><circle cx="98" cy="84" r="1.6" /><circle cx="-1" cy="70" r="1.3" />
    </g>
  </svg>
);

/* Lines running from the tools down into the orb, with rings turning around it */
const LINES = Array.from({ length: 13 }, (_, i) => 70 + i * 80);
const RINGS = [[190, 44], [300, 74], [420, 108]];

export function Orb() {
  return (
    <svg className="orb" viewBox="0 0 1100 470" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="fall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b48cff" stopOpacity="0.1" /><stop offset="1" stopColor="#b48cff" stopOpacity="0.75" /></linearGradient>
        <radialGradient id="halo"><stop offset="0" stopColor="#8a3ffc" stopOpacity="0.85" /><stop offset="0.45" stopColor="#5a1fc0" stopOpacity="0.35" /><stop offset="1" stopColor="#5a1fc0" stopOpacity="0" /></radialGradient>
        <radialGradient id="ball" cx="0.38" cy="0.3" r="0.8"><stop offset="0" stopColor="#c79bff" /><stop offset="0.5" stopColor="#7a2ff0" /><stop offset="1" stopColor="#33108a" /></radialGradient>
      </defs>
      <ellipse cx="550" cy="330" rx="430" ry="190" fill="url(#halo)" />
      {LINES.map((x, i) => {
        const d = `M${x} 0C${x} 130 550 110 550 300`;
        return (
          <g key={x} fill="none">
            <path d={d} stroke="url(#fall)" strokeWidth="1.5" />
            <path d={d} pathLength="100" className="orb__spark" style={{ animationDelay: `${-((i * 7) % 13) * 0.5}s` }} />
          </g>
        );
      })}
      {RINGS.map(([rx, ry], i) => (
        <g key={rx} fill="none">
          <ellipse cx="550" cy="330" rx={rx} ry={ry} stroke="#b48cff" strokeOpacity={0.55 - i * 0.12} strokeWidth="1.5" />
          <ellipse cx="550" cy="330" rx={rx} ry={ry} pathLength="100" className="orb__moon" style={{ animationDuration: `${14 + i * 8}s` }} />
        </g>
      ))}
      <circle cx="550" cy="318" r="62" fill="url(#ball)" />
      <path d="M512 288a52 52 0 0 1 66-16" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="5" strokeLinecap="round" />
      <text x="550" y="335" textAnchor="middle" fontSize="46" fill="#fff">AS</text>
    </svg>
  );
}
