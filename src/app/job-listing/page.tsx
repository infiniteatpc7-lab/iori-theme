import type { Metadata } from "next";
import ElementorRenderer from "@/components/elementor/ElementorRenderer";
import type { ElementorNode } from "@/components/elementor/utils";
import pageData from "@/data/pages/job-listing.json";

export const metadata: Metadata = {
  title: "Career & Job Listings",
  description: "Career & Job Listings - Iori Multipurpose Startup & SaaS Next.js website.",
};

export default function Page() {
  return <ElementorRenderer data={pageData as unknown as ElementorNode[]} />;
}
