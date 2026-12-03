import type { Metadata } from "next";
import ElementorRenderer from "@/components/elementor/ElementorRenderer";
import type { ElementorNode } from "@/components/elementor/utils";
import pageData from "@/data/pages/homepage-5.json";

export const metadata: Metadata = {
  title: "Homepage 5 - Marketing & Analytics",
  description: "Homepage 5 - Marketing & Analytics - Iori Multipurpose Startup & SaaS Next.js website.",
};

export default function Page() {
  return <ElementorRenderer data={pageData as unknown as ElementorNode[]} />;
}
