export function Spark({ data, label, className = "h-16 w-full" }: { data: readonly number[]; label: string; className?: string }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * 200},${56 - ((v - min) / (max - min || 1)) * 50}`).join(" ");
  return (
    <svg viewBox="0 0 200 60" preserveAspectRatio="none" role="img" aria-label={label} className={className}>
      <polygon points={`0,60 ${pts} 200,60`} fill="var(--background-color-peach)" />
      <polyline points={pts} fill="none" stroke="#ff7139" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
