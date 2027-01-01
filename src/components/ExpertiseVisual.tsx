import type { CSSProperties, ReactNode } from "react";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const orange = "var(--color-orange)";
const navy = "var(--color-navy)";

const Line = ({ path, at = 0, hot }: { path: string; at?: number; hot?: boolean }) => (
  <path className="viz-draw" style={d(at)} d={path} pathLength={1} fill="none" stroke={hot ? orange : "#fff"} strokeOpacity={hot ? 1 : 0.3} strokeWidth="2" />
);
const Box = ({ x, y, w, h, at = 0, hot, children }: { x: number; y: number; w: number; h: number; at?: number; hot?: boolean; children?: ReactNode }) => (
  <g className="viz-pop" style={d(at)}>
    <rect x={x} y={y} width={w} height={h} rx="5" fill={hot ? orange : "#fff"} fillOpacity={hot ? 1 : 0.13} />
    {children && (
      <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="600" fill={hot ? navy : "#fff"}>
        {children}
      </text>
    )}
  </g>
);
const Grow = ({ x, y, w, h = 8, at = 0, hot, faint }: { x: number; y: number; w: number; h?: number; at?: number; hot?: boolean; faint?: boolean }) => (
  <rect className="viz-grow" style={d(at)} x={x} y={y} width={w} height={h} rx="3" fill={hot ? orange : "#fff"} fillOpacity={hot ? 1 : faint ? 0.18 : 0.4} />
);

/** One small drawing per discipline, in the order of `expertise` in content.ts. */
const drawings = [
  // Technical SEO: a crawler reaches every page; the last one was blocked and is now open.
  <>
    {[90, 280, 470].map((x, i) => (
      <Line key={x} path={`M280 46 V66 H${x} V84`} at={150 + i * 90} hot={i === 2} />
    ))}
    {[40, 140, 230, 330, 420, 520].map((x, i) => (
      <Line key={x} path={`M${[90, 280, 470][i >> 1]} 114 V132 H${x} V150`} at={450 + i * 70} hot={i === 5} />
    ))}
    <Box x={225} y={14} w={110} h={32}>Home</Box>
    {["Shop", "Guides", "Care"].map((t, i) => (
      <Box key={t} x={[90, 280, 470][i] - 48} y={84} w={96} h={30} at={300 + i * 90}>{t}</Box>
    ))}
    {[40, 140, 230, 330, 420].map((x, i) => (
      <Box key={x} x={x - 32} y={150} w={64} h={30} at={600 + i * 70}>✓</Box>
    ))}
    <Box x={478} y={150} w={76} h={30} at={1150} hot>Indexed</Box>
  </>,
  // On-page SEO: the search and the page title say the same thing.
  <>
    <rect x="10" y="74" width="196" height="44" rx="22" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="1.5" />
    <text x="32" y="101" fontSize="15" fill="#fff">ceramic dinner set</text>
    <Line path="M206 96 H254" at={200} hot />
    <rect x="254" y="14" width="296" height="172" rx="8" fill="#fff" fillOpacity=".08" />
    <Grow x={274} y={34} w={120} h={7} at={250} faint />
    <g className="viz-pop" style={d(450)}>
      <rect x="270" y="54" width="264" height="36" rx="4" fill={orange} />
      <text x="282" y="78" fontSize="17" fontWeight="700" fill={navy}>Ceramic Dinner Sets for Six</text>
    </g>
    {[250, 232, 246, 150].map((w, i) => (
      <Grow key={i} x={274} y={108 + i * 18} w={w} at={650 + i * 90} faint={i === 3} />
    ))}
  </>,
  // Link building: relevant sites point to yours.
  <>
    {[[70, 34], [60, 100], [70, 166], [490, 34], [500, 100], [490, 166]].map(([x, y], i) => (
      <g key={i}>
        <path className="pulse-link" d={`M${x < 280 ? x + 56 : x - 56} ${y} Q ${(x + 280) / 2} ${y} 280 100`} fill="none" stroke={i % 2 ? "#fff" : orange} strokeOpacity={i % 2 ? 0.45 : 1} strokeWidth="2" />
        <Box x={x - 54} y={y - 16} w={108} h={32} at={150 + i * 90}>{["Journal", "Magazine", "Local news", "Trade site", "Blog", "Directory"][i]}</Box>
      </g>
    ))}
    <g className="viz-pop">
      <circle cx="280" cy="100" r="46" fill={orange} />
      <text x="280" y="105" textAnchor="middle" fontSize="15" fontWeight="800" fill={navy}>Your site</text>
    </g>
  </>,
  // Guest posting: one natural link inside a useful article.
  <>
    <rect x="30" y="10" width="300" height="180" rx="8" fill="#fff" fillOpacity=".08" />
    <text x="52" y="44" fontSize="17" fontWeight="700" fill="#fff">Hosting at home, simply</text>
    {[256, 240].map((w, i) => (
      <Grow key={i} x={52} y={64 + i * 20} w={w} at={150 + i * 110} />
    ))}
    <Grow x={52} y={104} w={84} at={400} />
    <Grow x={144} y={102} w={104} h={12} at={600} hot />
    {[248, 170].map((w, i) => (
      <Grow key={i} x={52} y={128 + i * 20} w={w} at={850 + i * 110} faint />
    ))}
    <Line path="M248 108 C330 108 330 100 410 100" at={900} hot />
    <Box x={410} y={78} w={124} h={44} at={1300} hot>Your guide</Box>
  </>,
  // Keyword research: the biggest search is not always the one to chase.
  <>
    {([["dinner set", 330, "Too broad"], ["ceramic dinner set", 250, "Crowded"], ["ceramic dinner set for six", 170, "Good fit"], ["how to gift dinnerware", 110, "Later"]] as const).map(([q, w, note], i) => (
      <g key={q}>
        <text x="10" y={35 + i * 47} fontSize="14" fontWeight={i === 2 ? 700 : 400} fill="#fff">{q}</text>
        <Grow x={200} y={18 + i * 47} w={w * 0.78} h={26} at={120 + i * 130} hot={i === 2} faint={i !== 2} />
        <text className="viz-pop" style={d(600 + i * 130)} x={212 + w * 0.78} y={36 + i * 47} fontSize="13" fontWeight="600" fill={i === 2 ? orange : "#fff"} fillOpacity={i === 2 ? 1 : 0.75}>{note}</text>
      </g>
    ))}
  </>,
  // Content strategy: connected pieces planned over the quarter.
  <>
    {["Month 1", "Month 2", "Month 3"].map((m, i) => (
      <g key={m}>
        <text x={140 + i * 138} y="24" fontSize="13" fill="#fff" fillOpacity=".75">{m}</text>
        <line x1={132 + i * 138} x2={132 + i * 138} y1="36" y2="190" stroke="#fff" strokeOpacity=".15" />
      </g>
    ))}
    {([["Care guides", [[140, 120, 1], [272, 90, 0], [400, 130, 0]]], ["Table ideas", [[190, 110, 0], [312, 120, 1]]], ["Gifting", [[270, 100, 0], [382, 160, 1]]]] as const).map(([t, bars], r) => (
      <g key={t}>
        <text x="10" y={68 + r * 52} fontSize="14" fontWeight="600" fill="#fff">{t}</text>
        {bars.map(([x, w, hot], i) => (
          <Grow key={x} x={x} y={48 + r * 52} w={w} h={30} at={150 + r * 160 + i * 140} hot={!!hot} faint={!hot} />
        ))}
      </g>
    ))}
  </>,
];

export const ExpertiseVisual = ({ index }: { index: number }) => (
  <svg viewBox="0 0 560 200" className="w-full">
    {drawings[index]}
  </svg>
);
