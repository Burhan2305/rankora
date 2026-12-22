import { HeroVisual } from "@/components/HeroVisual";
import { CaseList, Expertise, HeroTitle, Process } from "@/components/Home";
import { LinkNetwork } from "@/components/LinkNetwork";
import { Button, FinalCta, Heading, Reveal } from "@/components/ui";

const why = [
  ["It meets people mid-question", "Someone searching has already told you what they want. A page that answers well starts the relationship on useful ground."],
  ["It can keep working", "A helpful, well-maintained page can go on attracting visitors after it's published. It still needs care, and results are never fixed."],
  ["Authority is a reputation", "Clear expertise, a sound website and references from relevant sources help search engines and people judge whether to trust you."],
] as const;

export default function Home() {
  return (
    <>
      <section className="overflow-hidden">
        <div className="wrap grid items-center gap-14 py-14 lg:grid-cols-[1fr_1.05fr] lg:py-20">
          <div>
            <HeroTitle />
            <p className="lede mt-7 text-slate-ink">Search strategies and quality link building that help ambitious businesses strengthen their online presence and attract the right audience.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/audit">Get a Free SEO Audit</Button>
              <Button href="/services" variant="outline">
                Explore Our Services
              </Button>
            </div>
            <p className="mt-5 text-sm text-slate-ink">A fictional agency demo. The audit is simulated.</p>
          </div>
          <HeroVisual />
        </div>
      </section>

      <section className="border-t border-line py-24 lg:py-32">
        <div className="wrap">
          <Heading title="Our expertise" text="Six disciplines that work best as one plan: a sound site, pages people want and a reputation worth referring to." />
          <Expertise />
        </div>
      </section>

      <section className="bg-peach py-24 lg:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <Reveal>
            <h2 className="display h-l">Why search matters</h2>
            <p className="serif mt-8 text-3xl leading-snug lg:text-4xl">Paid attention stops when the budget does. A site that deserves to be found keeps giving people a reason to arrive.</p>
          </Reveal>
          <ul className="border-t border-navy">
            {why.map(([t, d], i) => (
              <li key={t} className="border-b border-navy/20 py-7">
                <Reveal delay={i * 80}>
                  <h3 className="text-xl font-bold">{t}</h3>
                  <p className="mt-2 text-navy/80">{d}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-navy py-24 text-white lg:py-32">
        <div className="wrap">
          <Reveal>
            <h2 className="display h-xl max-w-5xl">Authority isn&apos;t built overnight. It&apos;s earned.</h2>
          </Reveal>
          <div className="mt-14 grid items-center gap-14 lg:grid-cols-[1fr_1.35fr]">
            <div>
              <p className="lede text-mist">A relevant editorial backlink is one site telling its readers that yours is worth a visit. Over time, references like that support how a website is understood and trusted in search.</p>
              <p className="mt-5 text-mist">We pursue them through research, useful content and personal outreach. No link farms, private blog networks or automated schemes, and no promised rankings.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button href="/link-building">See how we build links</Button>
                <Button href="/guest-posting" variant="light">
                  Guest posting
                </Button>
              </div>
            </div>
            <LinkNetwork />
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="wrap">
          <Heading title="Our process" text="A loop more than a line: what we learn in the last step shapes the next round." />
          <Process />
        </div>
      </section>

      <section className="pb-24 lg:pb-32">
        <div className="wrap">
          <Heading title="Case studies" text="Three portfolio concepts showing how we would approach different search problems. The businesses and numbers are invented." />
          <CaseList />
          <div className="mt-10">
            <Button href="/dashboard" variant="outline">
              Explore the reporting dashboard demo
            </Button>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
