import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { featuredBlogPosts } from "@/data/blogPosts";

const BlogGatewayCard = () => {
  const featuredPost = featuredBlogPosts[0];

  return (
    <section id="blog" className="px-6 py-5">
      <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-border bg-card/55">
        <div className="flex flex-col gap-5 p-5 md:flex-row md:items-center md:justify-between md:p-6">
          <div className="min-w-0">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-accent">
              <Sparkles size={16} />
              Free growth resources
            </p>
            <h2 className="max-w-2xl font-heading text-xl font-bold leading-tight md:text-2xl">
              Learn what makes websites, SEO, and automation actually convert.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
              Read practical guides from Dynamic Media Craft before you invest
              in your next digital build.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {["SEO", "Websites", "Automation"].map((topic) => (
                <div
                  key={topic}
                  className="rounded-full border border-border bg-background/45 px-3 py-1.5"
                >
                  <span className="text-xs font-semibold text-foreground">
                    {topic}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col">
            <Link
              to="/blog"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground glow-primary transition hover:-translate-y-0.5"
            >
              Explore the blog
              <ArrowRight size={16} />
            </Link>
              <Link
                to={`/blog/${featuredPost.slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition hover:border-primary/50 hover:text-primary"
              >
                Featured post
                <ArrowRight size={16} />
              </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogGatewayCard;
