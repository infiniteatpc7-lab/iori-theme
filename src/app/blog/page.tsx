import type { Metadata } from "next";
import Link from "next/link";
import postsData from "@/data/posts.json";

export const metadata: Metadata = {
  title: "Blog",
  description: "Latest insights, startup stories, and SaaS marketing articles from Iori.",
};

interface PostItem {
  title: string;
  slug: string;
  date: string;
  excerpt: string;
}

export default function BlogPage() {
  const posts = postsData as PostItem[];

  return (
    <section className="section mt-50 mb-50">
      <div className="container">
        <div className="row mb-40">
          <div className="col-lg-12 text-center">
            <span className="title-line line-48">Our Blog</span>
            <h1 className="color-brand-1 mt-10 mb-15">Latest News &amp; Insights</h1>
            <p className="font-md color-grey-500">
              Stay updated with the latest SaaS, startup, and marketing trends.
            </p>
          </div>
        </div>
        <div className="row">
          {posts.map((post, idx) => (
            <div key={post.slug || idx} className="col-lg-4 col-md-6 mb-30 wow animate__animated animate__fadeInUp">
              <div className="card-blog-grid hover-up">
                <div className="card-image">
                  <Link href={`/blog/${post.slug}`}>
                    <img
                      src={`https://jthemes.net/themes/wp/iori/wp-content/uploads/2023/05/img${(idx % 6) + 1}.png`}
                      alt={post.title}
                    />
                  </Link>
                </div>
                <div className="card-info">
                  <Link href={`/blog/${post.slug}`}>
                    <h4 className="color-brand-1 mb-10">{post.title}</h4>
                  </Link>
                  <p className="font-sm color-grey-500 mb-15">
                    {post.excerpt ? post.excerpt.replace(/<[^>]+>/g, "").slice(0, 120) : ""}
                  </p>
                  <div className="mt-15 font-xs color-grey-400">
                    <span>{post.date?.slice(0, 10)}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
