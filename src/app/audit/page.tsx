import type { Metadata } from "next";
import { AuditForm } from "@/components/AuditForm";
import { Faq } from "@/components/ui";

export const metadata: Metadata = { title: "Free SEO Audit (Demo)", description: "Request a simulated SEO audit report: technical, on-page, content and link profile scores with recommendations." };

export default function Audit() {
  return (
    <>
      <section className="bg-peach">
        <div id="audit-tool" className="wrap grid scroll-mt-20 gap-12 py-16 lg:grid-cols-[1fr_1.35fr] lg:py-16">
          <div>
            <h1 className="display h-l">See where your search work could start</h1>
            <p className="lede mt-6">Tell us about your site and goal. You&apos;ll get a demonstration report in a few seconds.</p>
            <ul className="mt-9 border-t border-navy">
              {["Technical SEO score", "On-page SEO score", "Content score", "Link profile score", "Improvement recommendations"].map((x) => <li key={x} className="border-b border-navy/20 py-3.5 text-lg font-bold">{x}</li>)}
            </ul>
            <p className="serif mt-7 text-2xl">A simulation, so you can see the shape of a report before commissioning a real one.</p>
          </div>
          <div className="min-w-0"><AuditForm /></div>
        </div>
      </section>
      <section className="wrap grid gap-12 py-16 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="display h-l">About this audit</h2>
        <Faq items={[
          ["Is this a real audit of my website?", "No. The scores are simulated from what you type. Your website is not crawled and no third-party tool or search engine is contacted."],
          ["What would a real audit involve?", "A crawl of your site, a review of search performance data you share, content and competitor review, link profile analysis and a prioritised plan written by a person."],
          ["What happens to my details?", "They are stored only in this browser so the report survives a refresh. Choosing to audit another address clears it."],
        ]} />
      </section>
    </>
  );
}
