"use client";

import type { ReactElement } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { type Keyword, monthly } from "@/lib/seo";
import { motionAllowed, useClient } from "@/lib/motion";

type Row = (typeof monthly)[number];

const axis = { tick: { fontSize: 12, fill: "var(--color-slate-ink)" }, tickLine: false, axisLine: false } as const;
const tip = { contentStyle: { borderRadius: 4, border: "1px solid var(--border-color-navy)", background: "var(--background-color-white)", fontSize: 13 }, cursor: { fill: "var(--background-color-peach)", fillOpacity: 0.5 } } as const;
const grid = <CartesianGrid stroke="var(--color-line)" vertical={false} />;

export function Panel({ title, note, children, className = "" }: { title: string; note: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`sheet min-w-0 p-5 ${className}`}>
      <h2 className="font-bold">{title}</h2>
      <p className="text-sm text-slate-ink">{note}</p>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Frame({ label, height = 240, children }: { label: string; height?: number; children: ReactElement }) {
  const client = useClient();
  return (
    <div role="img" aria-label={label} style={{ height }}>
      {client && (
        <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 300, height }}>
          {children}
        </ResponsiveContainer>
      )}
    </div>
  );
}

export function Traffic({ data, height = 260, name = "Organic sessions" }: { data: readonly { month: string; sessions: number }[]; height?: number; name?: string }) {
  return (
    <Frame height={height} label={`${name} from ${data[0].sessions} to ${data.at(-1)!.sessions}`}>
      <AreaChart data={[...data]} margin={{ left: -12, right: 8 }}>
        {grid}
        <XAxis dataKey="month" {...axis} />
        <YAxis {...axis} />
        <Tooltip {...tip} />
        <Area name={name} dataKey="sessions" type="monotone" stroke="#ff7139" strokeWidth={3} fill="var(--background-color-peach)" isAnimationActive={motionAllowed()} activeDot={{ r: 6 }} />
      </AreaChart>
    </Frame>
  );
}

export function Distribution({ row }: { row: Row }) {
  const data = [
    { band: "1–3", count: row.top3 },
    { band: "4–10", count: row.top10 },
    { band: "11–20", count: row.top20 },
    { band: "21–50", count: row.top50 },
    { band: "51+", count: row.keywords - row.top3 - row.top10 - row.top20 - row.top50 },
  ];
  return (
    <Frame label={`Keyword ranking distribution: ${data.map((d) => `${d.count} in positions ${d.band}`).join(", ")}`}>
      <BarChart data={data} margin={{ left: -20 }}>
        {grid}
        <XAxis dataKey="band" {...axis} />
        <YAxis {...axis} />
        <Tooltip {...tip} />
        <Bar name="Keywords" dataKey="count" radius={[3, 3, 0, 0]} isAnimationActive={motionAllowed()}>
          {data.map((d, i) => (
            <Cell key={d.band} fill={i < 2 ? "#ff7139" : "var(--color-ink)"} />
          ))}
        </Bar>
      </BarChart>
    </Frame>
  );
}

export function Acquisition({ data }: { data: readonly Row[] }) {
  return (
    <Frame label="Backlinks gained and lost each month">
      <BarChart data={[...data]} margin={{ left: -20 }}>
        {grid}
        <XAxis dataKey="month" {...axis} />
        <YAxis {...axis} />
        <Tooltip {...tip} />
        <Bar name="Gained" dataKey="gained" fill="var(--color-ink)" isAnimationActive={motionAllowed()} />
        <Bar name="Lost" dataKey="lost" fill="#ff7139" isAnimationActive={motionAllowed()} />
      </BarChart>
    </Frame>
  );
}

export function Visibility({ data }: { data: readonly Row[] }) {
  return (
    <Frame label={`Search visibility from ${data[0].visibility}% to ${data.at(-1)!.visibility}%`}>
      <LineChart data={[...data]} margin={{ left: -20, right: 8 }}>
        {grid}
        <XAxis dataKey="month" {...axis} />
        <YAxis {...axis} unit="%" />
        <Tooltip {...tip} />
        <Line name="Visibility %" dataKey="visibility" type="monotone" stroke="var(--color-ink)" strokeWidth={3} dot={{ r: 3, fill: "#ff7139", stroke: "#ff7139" }} isAnimationActive={motionAllowed()} />
      </LineChart>
    </Frame>
  );
}

export function Movement({ keywords }: { keywords: readonly Keyword[] }) {
  const data = [...keywords]
    .map((k) => ({ keyword: k.keyword, change: k.previous - k.current }))
    .filter((k) => k.change !== 0)
    .sort((a, b) => Math.abs(b.change) - Math.abs(a.change))
    .slice(0, 8)
    .sort((a, b) => b.change - a.change);
  return (
    <Frame height={300} label={`Largest position changes: ${data.map((d) => `${d.keyword} ${d.change > 0 ? "up" : "down"} ${Math.abs(d.change)}`).join(", ")}`}>
      <BarChart data={data} layout="vertical" margin={{ left: 0, right: 12 }}>
        <CartesianGrid stroke="var(--color-line)" horizontal={false} />
        <XAxis type="number" {...axis} />
        <YAxis type="category" dataKey="keyword" width={150} {...axis} tickFormatter={(v: string) => (v.length > 22 ? `${v.slice(0, 21)}…` : v)} />
        <Tooltip {...tip} />
        <ReferenceLine x={0} stroke="var(--color-ink)" />
        <Bar name="Positions gained" dataKey="change" isAnimationActive={motionAllowed()}>
          {data.map((d) => (
            <Cell key={d.keyword} fill={d.change > 0 ? "var(--color-good)" : "#ff7139"} />
          ))}
        </Bar>
      </BarChart>
    </Frame>
  );
}
