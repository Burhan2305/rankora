import { X } from "lucide-react";
import type { Metadata } from "next";
import { LinkNetwork } from "@/components/LinkNetwork";
import { LinkPipeline, RelevanceCheck } from "@/components/LinkPage";
import { Button, DemoNote, FinalCta, Heading, PageHero, Reveal } from "@/components/ui";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Link Building", description: "Relevant editorial link building: guest posting, outreach, competitor analysis and link profile audits. No guaranteed rankings." };

const rows = (head: string[], body: string[][]) => (
  <div className="sheet relative overflow-x-auto shadow-sheet">
    <table className="w-full text-left text-sm">
      <thead className="bg-cream">
        <tr>{head.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
      </thead>
      <tbody>
        {body.map((r) => (
          <tr key={r[0]} className="border-t border-line">{r.map((c, i) => <td key={i} className={cn("px-4 py-3", i === r.length - 1 && "font-semibold text-rust")}>{c}</td>)}</tr>
        ))}
      </tbody>
    </table>
    <p className="border-t border-line px-4 py-2 text-xs text-slate-ink">Fictional sample data.</p>
  </div>
);

const quote = (
  <div className="sheet p-6 shadow-sheet">
    <p className="text-xs text-slate-ink">stylejournal.example / hosting-at-home</p>
    <p className="serif mt-3 text-2xl leading-relaxed">
      For everyday hosting, stoneware is forgiving. Our readers often ask how to look after it, and this{" "}
      <mark className="bg-peach px-1 text-navy underline decoration-orange decoration-2 underline-offset-4">plain guide to caring for glazed ceramics</mark> answers most of it.
    </p>
    <p className="mt-4 border-t border-line pt-3 text-sm text-slate-ink">The link sits where a reader would want it. That is what makes it contextual.</p>
  </div>
);

const email = (
  <div className="sheet p-6 text-sm shadow-sheet">
    <p className="border-b border-line pb-3"><b>Subject:</b> A care guide idea for your hosting series</p>
    <p className="mt-4">Hello Mahnoor,</p>
    <p className="mt-3">I enjoyed your piece on <span className="bg-peach">setting a table for large families</span>. A question in the comments about chipped glaze went unanswered.</p>
    <p className="mt-3">We could write you a practical care guide with <span className="bg-peach">our own photographs</span>. If it isn&apos;t a fit, no problem at all.</p>
    <p className="mt-4 text-slate-ink">Sample message. Highlights show what is specific to this recipient.</p>
  </div>
);

const blocks = [
  { id: "guest", title: "Guest Posting", text: "We look for publications whose readers would value what you know, pitch a specific topic and write to the editor's standard.", points: ["Relevant publication opportunities", "Original, useful content placements", "Clear labelling where a placement is paid"], visual: rows(["Publication", "Topic pitched", "Stage"], [["The Long Table", "Hosting at home", "Drafting"], ["Thread & Season", "Table styling for Eid", "Pitched"], ["Cartwise Weekly", "Packing fragile orders", "Editor review"]]) },
  { id: "editorial", title: "Editorial Link Building", text: "Links earned because an editor or writer decides your page improves theirs: original guides, data, tools or expert comment.", points: ["Contextual links inside relevant copy", "Assets worth citing", "Natural anchor text chosen by the publisher"], visual: quote },
  { id: "niche", title: "Niche-Relevant Placements", text: "A modest site that covers your subject closely can matter more to your audience than a large one that doesn't. We judge fit before metrics.", points: ["Topical relevance first", "Audience and location fit", "Third-party scores treated as hints, not goals"], visual: <RelevanceCheck /> },
  { id: "competitor", title: "Competitor Backlink Analysis", text: "Competitor profiles show who covers your market and what they found worth linking to. We turn that into opportunities of your own.", points: ["Shared and missed referring sites", "The pages that attract links", "Realistic openings ranked by effort"], visual: rows(["Referring site type", "Competitors cited", "Opening"], [["Home styling magazines", "3 of 3", "Strong"], ["Gift guides", "2 of 3", "Good"], ["Trade directories", "3 of 3", "Basic"], ["Unrelated coupon sites", "1 of 3", "Ignore"]]) },
  { id: "audit", title: "Link Profile Audits", text: "We review existing backlinks for quality, relevance and patterns that look manipulated, then recommend what to keep, watch or address.", points: ["Relevance and quality review", "Potential risk patterns", "Disavow considered only with a real reason"], visual: rows(["Referring link", "Observation", "Action"], [["foodnotes.example", "Relevant article", "Keep"], ["city-list.example", "Outdated address", "Correct"], ["xx-links-4u.example", "Link farm pattern", "Review"]]) },
  { id: "outreach", title: "Outreach Campaigns", text: "Small lists, specific ideas and patient relationships. Nothing is blasted to thousands of inboxes.", points: ["Personalized outreach", "Sensible follow-up", "Relationships that outlast one placement"], visual: email },
];

export default function LinkBuilding() {
  return (
    <>
      <PageHero
        title="Build authority through better connections."
        lede="A backlink is a reference. When it comes from a relevant page, chosen on editorial merit, it helps readers find you and helps search engines understand where you fit."
        aside={<div className="rounded-[6px] bg-navy p-5 text-white"><LinkNetwork /></div>}
      >
        <Button href="/contact">Discuss a link campaign</Button>
        <Button href="/guest-posting" variant="outline">Guest posting</Button>
      </PageHero>

      {blocks.map((b, i) => (
        <section key={b.id} className={cn("py-20 lg:py-24", i % 3 === 1 && "bg-white", i % 3 === 2 && "bg-peach")}>
          <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className={cn(i % 2 === 1 && "lg:order-2")}>
              <h2 className="display h-l">{b.title}</h2>
              <p className="lede mt-5">{b.text}</p>
              <ul className="mt-7 border-t border-navy">
                {b.points.map((p) => <li key={p} className="border-b border-navy/15 py-3 font-semibold">{p}</li>)}
              </ul>
            </Reveal>
            <Reveal delay={100} className="min-w-0">{b.visual}</Reveal>
          </div>
        </section>
      ))}

      <section className="bg-navy py-24 text-white">
        <div className="wrap">
          <Heading dark title="From research to monitoring" text="Select a stage to see what happens and what you get from it." />
          <LinkPipeline />
        </div>
      </section>

      <section className="py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="display h-l">What we won&apos;t do</h2>
            <p className="lede mt-5 text-slate-ink">Shortcuts that try to manipulate search engines can cost far more than they appear to give.</p>
            <div className="mt-8"><DemoNote>No one can honestly guarantee rankings or an authority score, so we don&apos;t.</DemoNote></div>
          </Reveal>
          <ul className="border-t border-navy">
            {["Private blog networks", "Link farms and bulk link packages", "Automated comment or profile links", "Undisclosed paid links dressed as editorial", "Guaranteed positions or authority scores"].map((n) => (
              <li key={n} className="flex items-center gap-4 border-b border-line py-5 text-xl font-bold"><X aria-hidden className="size-6 text-rust" />{n}</li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta title="Earn references worth having." />
    </>
  );
}
