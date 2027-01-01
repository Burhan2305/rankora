import { HeroField } from "@/components/HeroField";
import { Expertise, HeroTitle, Process } from "@/components/Home";
import { Button, FinalCta, Heading } from "@/components/ui";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden lg:grid lg:min-h-[calc(100svh-4.5rem)] lg:items-center">
        <div className="wrap pointer-events-none relative z-10 pt-14 lg:py-16">
          <HeroTitle />
          <div className="max-w-xl">
            <p className="rise lede mt-7 text-slate-ink [--d:500ms]">Search strategies and quality link building that help ambitious businesses strengthen their online presence and attract the right audience.</p>
            <div className="rise pointer-events-auto mt-9 flex w-fit flex-wrap gap-3 [--d:620ms]">
              <Button href="/audit">Get a Free SEO Audit</Button>
              <Button href="/services" variant="outline">
                Explore Our Services
              </Button>
            </div>
            <p className="rise mt-5 text-sm text-slate-ink [--d:740ms]">A fictional agency demo. The audit is simulated and the climb is an illustration, not a promised result.</p>
          </div>
        </div>
        <HeroField />
      </section>

      <section className="border-t border-line py-16 lg:py-16">
        <div className="wrap">
          <Heading title="Our expertise" text="Six disciplines that work best as one plan: a sound site, pages people want and a reputation worth referring to." />
          <Expertise />
        </div>
      </section>

      <section className="border-t border-line py-16 lg:py-16">
        <div className="wrap">
          <Heading title="Our process" text="A loop more than a line: what we learn in the last step shapes the next round." />
          <Process />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
