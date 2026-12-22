import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact", description: "Send a demo project inquiry for SEO strategy, guest posting, link building, technical SEO or full SEO management." };

export default async function Contact({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service = "" } = await searchParams;
  return (
    <section className="wrap grid gap-12 py-16 lg:grid-cols-[1fr_1.4fr] lg:py-24">
      <div>
        <h1 className="display h-l">Tell us what search should do for you</h1>
        <p className="lede mt-6 text-slate-ink">A few details help us suggest a sensible first step.</p>
        <ol className="mt-10 border-t border-navy">
          {[["We read your inquiry", "And look at your site before replying."], ["A short conversation", "About customers, goals and what you've tried."], ["A written first plan", "Priorities, effort and what we would not do."]].map(([t, d], i) => (
            <li key={t} className="flex gap-5 border-b border-line py-5"><span className="serif text-3xl text-rust">{i + 1}</span><span><b className="block">{t}</b><span className="text-slate-ink">{d}</span></span></li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-slate-ink">This is how an engagement would begin. RANKORA is fictional.</p>
      </div>
      <div className="min-w-0"><ContactForm key={service} service={service} /></div>
    </section>
  );
}
