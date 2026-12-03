import type { Metadata } from "next";
import ElementorRenderer from "@/components/elementor/ElementorRenderer";
import type { ElementorNode } from "@/components/elementor/utils";
import pageData from "@/data/pages/homepage.json";

export const metadata: Metadata = {
  title: "Iori - Multipurpose Startup & SaaS Theme",
  description: "Iori - Multipurpose Startup & SaaS Theme - Iori Multipurpose Startup & SaaS Next.js website.",
};

export default function Page() {
  return <ElementorRenderer data={pageData as unknown as ElementorNode[]} />;
}
