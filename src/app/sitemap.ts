import type { MetadataRoute } from "next";
import postsData from "@/data/posts.json";

const BASE_URL = "https://example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/homepage-2",
    "/homepage-3",
    "/homepage-4",
    "/homepage-5",
    "/homepage-6",
    "/homepage-7",
    "/homepage-8",
    "/homepage-9",
    "/homepage-10",
    "/homepage-11",
    "/homepage-12",
    "/about-us",
    "/our-services",
    "/pricing",
    "/team",
    "/help-center",
    "/terms-conditions",
    "/job-listing",
    "/job-details",
    "/contact",
    "/portfolio",
    "/case-study-one",
    "/case-study-two",
    "/blog",
    "/blog-listing-1",
    "/blog-listing-2",
    "/shop",
  ];

  const postRoutes = (postsData as Array<{ slug: string }>)
    .filter((p) => p.slug)
    .map((p) => `/blog/${p.slug}`);

  return [...staticRoutes, ...postRoutes].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
