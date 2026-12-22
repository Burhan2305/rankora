"use client";

import { ArrowDown, ArrowUp, Plus, Search, Trash2 } from "lucide-react";
import { type FormEvent, useState } from "react";
import { type Keyword, simulate } from "@/lib/seo";
import { cn } from "../ui";

type Key = "keyword" | "volume" | "current" | "previous" | "change" | "difficulty";
const cols: [Key, string][] = [["keyword", "Keyword"], ["volume", "Search volume"], ["current", "Current position"], ["previous", "Previous position"], ["change", "Change"], ["difficulty", "Difficulty"]];
const value = (k: Keyword, key: Key) => (key === "change" ? k.previous - k.current : k[key]);

export function Keywords({ all, onAdd, onRemove }: { all: readonly Keyword[]; onAdd: (k: Keyword) => void; onRemove: (name: string) => void }) {
  const [q, setQ] = useState("");
  const [move, setMove] = useState("all");
  const [diff, setDiff] = useState("all");
  const [sort, setSort] = useState<{ key: Key; dir: 1 | -1 }>({ key: "volume", dir: -1 });
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");

  const rows = all
    .filter((k) => {
      const c = k.previous - k.current;
      return (
        k.keyword.includes(q.trim().toLowerCase()) &&
        (move === "all" || (move === "up" ? c > 0 : move === "down" ? c < 0 : c === 0)) &&
        (diff === "all" || (diff === "easy" ? k.difficulty < 30 : diff === "medium" ? k.difficulty >= 30 && k.difficulty < 55 : k.difficulty >= 55))
      );
    })
    .sort((a, b) => {
      const x = value(a, sort.key);
      const y = value(b, sort.key);
      return (typeof x === "string" ? x.localeCompare(y as string) : x - (y as number)) * sort.dir;
    });

  const add = (e: FormEvent) => {
    e.preventDefault();
    const name = draft.trim().toLowerCase().replace(/\s+/g, " ");
    if (name.length < 3) return setError("Enter a keyword of at least 3 characters.");
    if (all.some((k) => k.keyword === name)) return setError("That keyword is already tracked.");
    const [a, b, c, d] = simulate(name, "keyword").map((s) => s.score - 45);
    onAdd({ keyword: name, volume: a * 90, current: b, previous: b + (c % 11) - 4 > 0 ? b + (c % 11) - 4 : b, difficulty: d + 15, custom: true });
    setDraft("");
    setError("");
    setQ("");
    setMove("all");
    setDiff("all");
  };

  return (
    <section className="sheet p-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-bold">Keyword tracker</h2>
          <p aria-live="polite" className="text-sm text-slate-ink">{rows.length} of {all.length} keywords, demo values</p>
        </div>
        <form onSubmit={add} noValidate className="flex w-full gap-2 sm:w-auto">
          <input aria-label="New keyword" aria-invalid={!!error} className="field min-h-11 sm:w-64" placeholder="Add a keyword to track" value={draft} onChange={(e) => { setDraft(e.target.value); setError(""); }} />
          <button className="inline-flex shrink-0 items-center gap-1.5 rounded-[4px] bg-navy px-4 font-semibold text-white hover:bg-orange hover:text-navy">
            <Plus aria-hidden className="size-4" /> Add
          </button>
        </form>
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-rust">{error}</p>}
      <div className="mt-4 grid gap-3 sm:grid-cols-[1.5fr_1fr_1fr]">
        <label className="relative block">
          <span className="sr-only">Search keywords</span>
          <Search aria-hidden className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate" />
          <input type="search" className="field pl-10" placeholder="Search keywords" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <select aria-label="Filter by movement" className="field" value={move} onChange={(e) => setMove(e.target.value)}>
          <option value="all">All movement</option>
          <option value="up">Moved up</option>
          <option value="down">Moved down</option>
          <option value="same">No change</option>
        </select>
        <select aria-label="Filter by difficulty" className="field" value={diff} onChange={(e) => setDiff(e.target.value)}>
          <option value="all">All difficulty</option>
          <option value="easy">Easy (under 30)</option>
          <option value="medium">Medium (30 to 54)</option>
          <option value="hard">Hard (55 and over)</option>
        </select>
      </div>
      <div className="relative mt-4 overflow-x-auto">
        <table className="w-full min-w-[46rem] text-sm">
          <thead>
            <tr className="border-b border-navy text-left">
              {cols.map(([key, label]) => (
                <th key={key} aria-sort={sort.key === key ? (sort.dir === 1 ? "ascending" : "descending") : "none"} className="py-1 pr-3 font-semibold">
                  <button type="button" className="inline-flex items-center gap-1 py-2 hover:text-rust" onClick={() => setSort({ key, dir: sort.key === key ? (-sort.dir as 1 | -1) : key === "keyword" || key === "current" ? 1 : -1 })}>
                    {label}
                    {sort.key === key && (sort.dir === 1 ? <ArrowUp aria-hidden className="size-3.5" /> : <ArrowDown aria-hidden className="size-3.5" />)}
                  </button>
                </th>
              ))}
              <th><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {rows.map((k) => {
              const c = k.previous - k.current;
              return (
                <tr key={k.keyword} className="border-b border-line hover:bg-cream">
                  <th scope="row" className="py-3 pr-3 text-left font-medium">{k.keyword}{k.custom && <span className="ml-2 bg-peach px-1.5 text-xs">added</span>}</th>
                  <td>{k.volume.toLocaleString("en-US")}</td>
                  <td className="font-bold">{k.current}</td>
                  <td>{k.previous}</td>
                  <td className={cn("font-semibold", c > 0 ? "text-good" : c < 0 ? "text-rust" : "text-slate-ink")}>{c > 0 ? `▲ ${c}` : c < 0 ? `▼ ${-c}` : "—"}</td>
                  <td>
                    <span className="flex items-center gap-2">
                      <span className="w-6">{k.difficulty}</span>
                      <span aria-hidden className="h-1.5 w-20 bg-line"><span className={cn("block h-full", k.difficulty >= 55 ? "bg-orange" : "bg-navy")} style={{ width: `${k.difficulty}%` }} /></span>
                    </span>
                  </td>
                  <td className="text-right">
                    {k.custom && <button type="button" aria-label={`Stop tracking ${k.keyword}`} onClick={() => onRemove(k.keyword)} className="p-2 hover:text-rust"><Trash2 aria-hidden className="size-4" /></button>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!rows.length && (
          <p className="py-10 text-center">
            No keywords match.{" "}
            <button type="button" className="font-semibold text-rust underline" onClick={() => { setQ(""); setMove("all"); setDiff("all"); }}>Clear filters</button>
          </p>
        )}
      </div>
    </section>
  );
}
