import type { Metadata } from "next";
import caseStudies from "@/data/case-studies.json";

export const metadata: Metadata = {
  title: "Case Study Two",
  description: "Case Study Two - Iori Multipurpose Startup & SaaS Theme.",
};

export default function CaseStudyTwoPage() {
  const html = (caseStudies as Record<string, string>)["case-study-two"] || "";
  return (
    <section className="section mt-50 mb-70">
      <div className="container">
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </section>
  );
}
