import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseDashboard } from "@/components/CaseDashboard";
import { Button, FinalCta, Reveal } from "@/components/ui";
import { cases } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => cases.find((c) => c.slug === slug);

export const generateStaticParams = () => cases.map((c) => ({ slug: c.slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = find((await params).slug);
  return c ? { title: `${c.title} (fictional case study)`, description: c.summary } : {};
}

export default async function CasePage({ params }: Props) {
  const c = find((await params).slug);
  if (!c) notFound();
  const next = cases[(cases.indexOf(c) + 1) % cases.length];
  return (
    <>
      <section className="bg-navy text-white">
        <div className="wrap py-16 lg:py-24">
          <Link href="/case-studies" className="text-sm text-mist underline underline-offset-4 hover:text-orange">All case studies</Link>
          <p className="mt-8"><span className="bg-orange px-2 py-1 text-sm font-bold text-navy">Fictional portfolio concept with illustrative data</span></p>
          <h1 className="display h-xl mt-5">{c.title}</h1>
          <p className="serif mt-5 max-w-3xl text-2xl text-peach">{c.summary}</p>
          <p className="mt-5 text-mist">{c.sector}. {c.business}.</p>
        </div>
      </section>
      <section className="wrap grid gap-12 py-20 lg:grid-cols-2">
        <Reveal><h2 className="h-m">Business challenge</h2><p className="lede mt-4">{c.challenge}</p></Reveal>
        <Reveal delay={90}>
          <h2 className="h-m">Strategy</h2>
          <ol className="mt-4 border-t border-navy">{c.strategy.map((s, i) => <li key={s} className="flex gap-4 border-b border-line py-4"><span className="serif text-2xl text-rust">{i + 1}</span>{s}</li>)}</ol>
        </Reveal>
      </section>
      <section className="bg-peach py-20">
        <div className="wrap">
          <h2 className="display h-l">SEO work performed</h2>
          <p className="mt-3">In this concept scenario.</p>
          <dl className="mt-8 border-t border-navy">{c.work.map(([t, d]) => <div key={t} className="grid gap-1 border-b border-navy/20 py-5 md:grid-cols-[14rem_1fr]"><dt className="text-xl font-bold">{t}</dt><dd>{d}</dd></div>)}</dl>
        </div>
      </section>
      <section className="wrap grid gap-12 py-20 lg:grid-cols-[1.5fr_1fr]">
        <div className="min-w-0"><CaseDashboard item={c} /></div>
        <div>
          <h2 className="h-m">Lessons learned</h2>
          <ul className="mt-5 space-y-5">{c.lessons.map((l) => <li key={l} className="serif border-l-4 border-orange pl-5 text-2xl leading-snug">{l}</li>)}</ul>
          <div className="mt-10"><Button href={`/case-studies/${next.slug}`} variant="outline">Next: {next.title}</Button></div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
