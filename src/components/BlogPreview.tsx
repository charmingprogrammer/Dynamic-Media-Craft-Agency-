import { ArrowRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { featuredBlogPosts } from "@/data/blogPosts";

const BlogPreview = () => {
  return (
    <section id="blog" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-accent">
              <BookOpen size={16} />
              Growth Library
            </p>
            <h2 className="font-heading text-3xl font-bold md:text-5xl">
              Latest <span className="text-gradient">SEO guides</span>
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              Helpful articles on website development, digital marketing,
              automation, and local SEO for businesses that want better reach.
            </p>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/70 px-5 py-3 text-sm font-semibold transition hover:border-primary/40 hover:text-primary"
          >
            View all posts
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {featuredBlogPosts.map((post) => (
            <article
              key={post.slug}
              className="group rounded-lg border border-border bg-card/50 p-6 transition hover:-translate-y-1 hover:border-primary/35 hover:bg-card"
            >
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-accent">
                {post.category}
              </span>
              <h3 className="mt-5 font-heading text-xl font-semibold leading-tight">
                <Link to={`/blog/${post.slug}`} className="hover:text-primary">
                  {post.title}
                </Link>
              </h3>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                {post.excerpt}
              </p>
              <Link
                to={`/blog/${post.slug}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary"
              >
                Read article
                <ArrowRight
                  size={16}
                  className="transition group-hover:translate-x-1"
                />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
