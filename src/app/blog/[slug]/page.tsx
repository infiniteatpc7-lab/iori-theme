import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import postsData from "@/data/posts.json";

interface PostItem {
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  content: string;
}

const posts = postsData as PostItem[];

export function generateStaticParams() {
  return posts.filter((p) => p.slug).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return {
    title: post?.title || "Blog Post",
    description: post?.excerpt?.replace(/<[^>]+>/g, "").slice(0, 155) || "Iori Blog Post",
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <section className="section mt-50 mb-70">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9">
            <div className="breadcrumbs mb-30">
              <ul>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/blog">Blog</Link>
                </li>
                <li>{post.title}</li>
              </ul>
            </div>
            <h1 className="color-brand-1 mb-20">{post.title}</h1>
            <div className="font-sm color-grey-400 mb-30">
              Published on {post.date?.slice(0, 10)}
            </div>
            <div
              className="content-detail font-md color-grey-500"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
