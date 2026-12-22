import type { Metadata } from "next";
import { CaseList } from "@/components/Home";
import { DemoNote, FinalCta, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Case Studies", description: "Three fictional portfolio concepts with illustrative data: e-commerce, SaaS and local business SEO." };

export default function Cases() {
  return (
    <>
      <PageHero title="Three search problems, worked through" lede="Each study shows a challenge, a strategy, the work and what we would take from it." />
      <section className="wrap pb-24">
        <div className="pt-8"><DemoNote>All three are fictional portfolio concepts. The businesses, figures and outcomes are invented. There are no client testimonials.</DemoNote></div>
        <CaseList />
      </section>
      <FinalCta />
    </>
  );
}
