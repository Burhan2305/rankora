import type { Metadata } from "next";
import { Dashboard } from "@/components/dashboard/Dashboard";
import { FinalCta } from "@/components/ui";

export const metadata: Metadata = { title: "Reporting Dashboard", description: "An interactive demo SEO reporting dashboard with fictional data: traffic, keywords, backlinks and a simulated audit." };

export default function Page() {
  return (
    <>
      <Dashboard />
      <div className="mt-12">
        <FinalCta title="Want reporting this clear?" />
      </div>
    </>
  );
}
