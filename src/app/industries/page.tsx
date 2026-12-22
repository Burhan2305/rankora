import type { Metadata } from "next";
import { IndustryExplorer } from "@/components/Industries";
import { FinalCta, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Industries", description: "How SEO priorities differ for e-commerce, SaaS, real estate, healthcare, education, professional services, fashion and hospitality." };

export default function Industries() {
  return (
    <>
      <PageHero title="Every industry searches differently" lede="The craft is shared. The questions, the risks and the pages that matter are not. Choose a field to see how our approach shifts." />
      <section className="wrap py-16 lg:py-24"><IndustryExplorer /></section>
      <FinalCta title="Your market has its own searches." />
    </>
  );
}
