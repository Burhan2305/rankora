import type { Metadata } from "next";
import { CrawlMap, ProfileCompare, SnippetEditor, TopicCluster } from "@/components/ServiceVisuals";
import { Button, FinalCta, PageHero, Reveal } from "@/components/ui";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "SEO Services", description: "Technical SEO, on-page SEO, off-page SEO and content strategy, explained with interactive examples." };

const sections = [
  {
    id: "technical",
    name: "Technical SEO",
    claim: "If a page can't be reached and understood, nothing else gets a chance.",
    items: [["Technical website audits", "A prioritised list of what is blocking or wasting search attention."], ["Crawlability", "Clear paths, sensible robots rules and a sitemap that matches reality."], ["Indexing", "The right pages in the index and duplicates pointed to one version."], ["Core Web Vitals", "Loading, responsiveness and layout stability, fixed where visitors feel it."], ["Website architecture", "Important pages close to the front door and grouped logically."], ["Structured data", "Accurate markup that describes products, articles and organisations."]],
    visual: <CrawlMap />,
  },
  {
    id: "on-page",
    name: "On-Page SEO",
    claim: "Each page should answer one need clearly enough that nobody has to search again.",
    items: [["Keyword research", "The words real customers use, grouped by what they mean."], ["Search intent", "Whether a searcher wants to learn, compare or buy, and what page fits."], ["Title and meta descriptions", "Honest, specific summaries that earn the click."], ["Heading optimization", "A readable outline for people and machines."], ["Internal linking", "Connections that show which pages matter and what to read next."], ["Content optimization", "Stronger answers, current facts and less filler."]],
    visual: <SnippetEditor />,
  },
  {
    id: "off-page",
    name: "Off-Page SEO",
    claim: "What others say about you carries weight you can't write yourself.",
    items: [["Backlink strategy", "Which pages deserve references, and from what kind of source."], ["Link profile analysis", "Relevance, quality and risk across the links you already have."], ["Competitor research", "Where similar businesses are cited and what earned it."], ["Editorial outreach", "Personal pitches with something useful attached."], ["Digital PR opportunities", "Original data, expert comment and stories worth covering."]],
    visual: <ProfileCompare />,
  },
  {
    id: "content",
    name: "Content Strategy",
    claim: "Depth comes from connected pages, not from publishing more often.",
    items: [["Content gap analysis", "Questions your audience asks that you don't yet answer."], ["Topic clusters", "A central page supported by focused articles."], ["Keyword mapping", "One clear home for each group of searches, so pages don't compete."], ["Content calendars", "A realistic schedule your team can keep."], ["Content optimization", "Refreshing, merging or retiring what already exists."]],
    visual: <TopicCluster />,
  },
];

export default function Services() {
  return (
    <>
      <PageHero title="SEO services built around how search actually works" lede="Four connected areas of work. We start where your site is weakest, not where the package says to.">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="rounded-[4px] border border-navy px-4 py-2.5 text-sm font-semibold hover:bg-navy hover:text-white">
            {s.name}
          </a>
        ))}
      </PageHero>
      {sections.map((s, i) => (
        <section key={s.id} id={s.id} className={cn("scroll-mt-20 py-14 lg:py-16", i % 2 ? "bg-white" : "")}>
          <div className="wrap grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
            <div className="min-w-0">
              <Reveal>
                <h2 className="display h-l">{s.name}</h2>
                <p className="serif mt-4 max-w-xl text-2xl text-rust">{s.claim}</p>
              </Reveal>
              <dl className="mt-10 border-t border-navy">
                {s.items.map(([t, d]) => (
                  <div key={t} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
                    <dt className="font-bold">{t}</dt>
                    <dd className="text-slate-ink">{d}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Reveal className="min-w-0 self-start lg:sticky lg:top-28">{s.visual}</Reveal>
          </div>
        </section>
      ))}
      <section className="bg-navy py-16 text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <h2 className="h-m max-w-2xl">See how this work could be reported, in a working demo dashboard.</h2>
          <Button href="/dashboard">Open the dashboard</Button>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
