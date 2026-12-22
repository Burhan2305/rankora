import type { Metadata } from "next";
import { Process } from "@/components/Home";
import { Button, FinalCta, Heading, PageHero, Reveal } from "@/components/ui";

export const metadata: Metadata = { title: "About", description: "RANKORA is a fictional SEO agency, a portfolio concept by BURHAN showing how search work can be presented honestly." };

const principles = [
  ["Explain it plainly", "If a client can't follow why we're doing something, we haven't finished the thinking."],
  ["Earn it", "Links, mentions and rankings that are manufactured tend to be borrowed. We'd rather build what lasts."],
  ["Show the misses", "A report that only contains good news isn't a report."],
  ["Serve the reader", "Pages written for people who came with a question hold up better than pages written to fill a keyword slot."],
] as const;

export default function About() {
  return (
    <>
      <PageHero title="A search agency that says what it can't promise" lede="RANKORA is a fictional agency, designed by BURHAN to show the SEO services and the kind of website it can build for a business.">
        <Button href="/contact">Start a conversation</Button>
      </PageHero>
      <section className="bg-navy py-24 text-white">
        <div className="wrap">
          <Reveal><p className="serif max-w-5xl text-3xl leading-snug sm:text-5xl sm:leading-tight">Nobody controls a search engine. What can be controlled is how sound a site is, how useful its pages are and how honestly it builds its name.</p></Reveal>
          <ul className="mt-16 grid gap-x-16 md:grid-cols-2">
            {principles.map(([t, d]) => <li key={t} className="border-t border-white/25 py-7"><h2 className="h-m text-orange">{t}</h2><p className="mt-3 text-mist">{d}</p></li>)}
          </ul>
        </div>
      </section>
      <section className="py-24">
        <div className="wrap">
          <Heading title="How we work" text="Four steps, repeated. Each round starts from what the last one showed." />
          <Process />
        </div>
      </section>
      <section className="bg-peach py-24">
        <div className="wrap grid gap-12 md:grid-cols-2">
          <div><h2 className="display h-l">What is real here</h2><p className="lede mt-5">The service descriptions and the working interface: forms that validate, a dashboard you can use and an audit flow you can try.</p></div>
          <div><h2 className="display h-l">What is invented</h2><p className="lede mt-5">The agency, its data, the publications, the domains and all three case studies. There are no clients, awards or testimonials to claim.</p></div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
