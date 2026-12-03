import type { Metadata } from "next";
import caseStudies from "@/data/case-studies.json";

export const metadata: Metadata = {
  title: "Case Study One",
  description: "Case Study One - Iori Multipurpose Startup & SaaS Theme.",
};

export default function CaseStudyOnePage() {
  const html = (caseStudies as Record<string, string>)["case-study-one"] || "";
  return (
    <section className="section mt-50 mb-70">
      <div className="container">
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </section>
  );
}
