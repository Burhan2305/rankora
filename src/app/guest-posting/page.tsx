import type { Metadata } from "next";
import { Explorer } from "@/components/Explorer";
import { Button, Faq, FinalCta, Heading, PageHero, Reveal } from "@/components/ui";

export const metadata: Metadata = { title: "Guest Posting", description: "How guest posting works, our editorial standards and a publication opportunity explorer with fictional demo data." };

const steps = [
  ["Agree the aim", "Which audience, which subjects and which pages of yours are genuinely useful to link to."],
  ["Shortlist publications", "Check topical fit, readership and editorial standards before anyone is contacted."],
  ["Pitch an idea", "A specific title and angle for that publication, sent to a named editor."],
  ["Write and revise", "Original writing to their guidelines, with your expertise in it and your approval."],
  ["Publish and record", "Check the live page, link and disclosure, then log it and watch referral visits."],
];

const standards = [
  ["Niche relevance", "The publication covers your field or serves your audience. If the connection needs explaining, it's too weak."],
  ["Content quality", "Original, accurate, specific and useful without the link. No spun or mass-produced text."],
  ["Outreach approach", "One person writing to one person, with a reason for choosing them. We take no for an answer."],
  ["Editorial standards", "The editor can edit or decline. Paid placements are disclosed and links are marked as the rules require."],
];

const criteria = [["Topical fit", "Does it regularly publish on this subject?"], ["Readers", "Is there evidence real people read and respond?"], ["Editorial care", "Named authors, corrections and a visible policy?"], ["Link behaviour", "Are outbound links sensible, or is every post selling something?"], ["Search presence", "Are its pages indexed and found for relevant topics?"], ["Disclosure", "Is sponsored content labelled honestly?"]];

export default function GuestPosting() {
  return (
    <>
      <PageHero
        title="Guest posts an editor would publish anyway"
        lede="You contribute an article that serves another site&apos;s readers. They get good content; you get a relevant audience, a credit and, where it helps the reader, a link."
        aside={
          <figure className="sheet rotate-0 p-7 shadow-sheet lg:rotate-1">
            <p className="text-xs text-slate-ink">Sample byline, fictional publication</p>
            <p className="h-m mt-3">Packing ceramics so they arrive whole</p>
            <p className="serif mt-4 text-xl text-slate-ink">Seven lessons from shipping fragile orders across long distances, including the ones we learned by breaking things.</p>
            <figcaption className="mt-5 border-t border-line pt-4 text-sm">Written by a guest contributor. One link to a packing checklist, placed in step three.</figcaption>
          </figure>
        }
      >
        <Button href="#explorer">Explore sample publications</Button>
        <Button href="/contact?service=Guest+Posting" variant="outline">Enquire</Button>
      </PageHero>

      <section className="py-16">
        <div className="wrap">
          <Heading title="How guest posting works" text="The placement process, from the first conversation to a live article. Timelines depend on each editor." />
          <ol className="mt-12 border-t border-navy">
            {steps.map(([t, d], i) => (
              <li key={t} className="border-b border-line">
                <Reveal className="grid gap-2 py-6 md:grid-cols-[5rem_18rem_1fr] md:items-baseline">
                  <span className="serif text-3xl text-rust">{i + 1}</span>
                  <h3 className="text-xl font-bold">{t}</h3>
                  <p className="text-slate-ink">{d}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-navy py-16 text-white">
        <div className="wrap grid gap-x-16 gap-y-12 md:grid-cols-2">
          {standards.map(([t, d]) => (
            <Reveal key={t} className="border-t-2 border-orange pt-6">
              <h2 className="h-m">{t}</h2>
              <p className="mt-3 text-mist">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="explorer" className="scroll-mt-20 py-16">
        <div className="wrap">
          <Heading title="Publication opportunity explorer" text="Filter sample opportunities, read each one's requirements and save a shortlist." />
          <Explorer />
        </div>
      </section>

      <section className="bg-peach py-16">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <Reveal><h2 className="display h-l">How we evaluate a publication</h2><p className="lede mt-5">Six questions, asked before any pitch. A popular third-party score can&apos;t answer them.</p></Reveal>
          <dl className="grid gap-px bg-navy/20 sm:grid-cols-2">
            {criteria.map(([t, d]) => <div key={t} className="bg-cream p-6"><dt className="font-bold">{t}</dt><dd className="mt-2 text-slate-ink">{d}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="py-16">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="display h-l">Common questions</h2>
          <Faq items={[
            ["Will a guest post improve our rankings?", "It may support your search presence as part of wider work, but no single article guarantees a ranking change. Judge it by relevance, readers and quality too."],
            ["Do you pay for placements?", "Some publications charge for contributed or sponsored content. Where money changes hands it should be disclosed and the link marked accordingly, for example as sponsored."],
            ["Who writes the article?", "We draft it with input from your team, so it carries real knowledge. You approve it before it goes to the editor."],
            ["How many placements can we expect?", "It depends on your field, your assets and editors' decisions. We plan outreach volumes, not guaranteed acceptances."],
            ["Can we choose the anchor text?", "We can suggest natural wording. The editor decides, and repeated keyword-heavy anchors are a warning sign."],
          ]} />
        </div>
      </section>
      <FinalCta title="Put your expertise where readers are." />
    </>
  );
}
