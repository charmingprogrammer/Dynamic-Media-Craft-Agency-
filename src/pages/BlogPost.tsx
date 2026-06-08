import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  PenLine,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { blogPosts, getBlogPostBySlug } from "@/data/blogPosts";
import NotFound from "./NotFound";

const BlogPost = () => {
  const { slug } = useParams();
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return <NotFound />;
  }

  const relatedPosts = blogPosts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Organization",
      name: "Dynamic Media Craft",
      url: "https://dynamicmediacraft.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Dynamic Media Craft",
      logo: {
        "@type": "ImageObject",
        url: "https://dynamicmediacraft.com/logo.png",
      },
    },
    mainEntityOfPage: `https://dynamicmediacraft.com/blog/${post.slug}`,
    keywords: post.keywords.join(", "),
    mainEntity: post.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={post.metaTitle}
        description={post.description}
        canonicalPath={`/blog/${post.slug}`}
        type="article"
        keywords={post.keywords}
        jsonLd={jsonLd}
      />
      <main>
        <article>
          <header className="relative overflow-hidden border-b border-border">
            <div className="absolute inset-0 hero-grid opacity-15" />
            <div className="container relative mx-auto px-6 py-14 md:py-20">
              <Link
                to="/blog"
                className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-primary"
              >
                <ArrowLeft size={16} />
                Blog
              </Link>

              <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-end">
                <div>
                  <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">
                    {post.hero.eyebrow}
                  </p>
                  <h1 className="max-w-4xl font-heading text-4xl font-bold leading-tight md:text-6xl">
                    {post.title}
                  </h1>
                  <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
                    {post.description}
                  </p>
                </div>

                <aside className="rounded-lg border border-border bg-card/70 p-6">
                  <div className="flex items-center gap-3 border-b border-border pb-5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <PenLine size={20} />
                    </span>
                    <div>
                      <p className="font-heading text-lg font-semibold">
                        Dynamic Media Craft
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Agency insight
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <CalendarDays size={16} className="text-accent" />
                      Updated{" "}
                      {new Date(post.updatedAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock size={16} className="text-accent" />
                      {post.readingTime}
                    </span>
                  </div>
                </aside>
              </div>
            </div>
          </header>

          <div className="container mx-auto grid gap-12 px-6 py-16 lg:grid-cols-[minmax(0,760px)_320px]">
            <div className="space-y-12">
              <div className="rounded-lg border border-border bg-card/45 p-6">
                <p className="text-sm font-medium uppercase tracking-widest text-accent">
                  In this guide
                </p>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {post.sections.map((section) => (
                    <a
                      key={section.heading}
                      href={`#${section.heading
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/(^-|-$)/g, "")}`}
                      className="rounded-md border border-border bg-background/45 px-4 py-3 text-sm text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                    >
                      {section.heading}
                    </a>
                  ))}
                </div>
              </div>

              {post.sections.map((section) => (
                <section
                  key={section.heading}
                  id={section.heading
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")
                    .replace(/(^-|-$)/g, "")}
                  className="scroll-mt-32"
                >
                  <h2 className="font-heading text-3xl font-semibold leading-tight">
                    {section.heading}
                  </h2>
                  <div className="mt-5 space-y-5 text-base leading-8 text-muted-foreground">
                    {section.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}

              <section className="rounded-lg border border-border bg-card/60 p-6 md:p-8">
                <h2 className="font-heading text-3xl font-semibold">FAQs</h2>
                <div className="mt-6 space-y-6">
                  {post.faqs.map((faq) => (
                    <div key={faq.question}>
                      <h3 className="flex items-start gap-3 font-heading text-xl font-semibold">
                        <CheckCircle2
                          size={20}
                          className="mt-1 shrink-0 text-accent"
                        />
                        {faq.question}
                      </h3>
                      <p className="mt-3 leading-7 text-muted-foreground">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-lg border border-border bg-card/60 p-6">
                <p className="text-sm text-muted-foreground">Article focus</p>
                <div className="mt-4 flex items-end gap-3">
                  <span className="font-heading text-5xl font-bold text-gradient">
                    {post.hero.stat}
                  </span>
                  <span className="pb-2 text-sm text-muted-foreground">
                    {post.hero.statLabel}
                  </span>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {post.keywords.slice(0, 5).map((keyword) => (
                    <span
                      key={keyword}
                      className="rounded-full border border-border bg-background/50 px-3 py-1 text-xs text-muted-foreground"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-primary/30 bg-primary/10 p-6">
                <h2 className="font-heading text-xl font-semibold">
                  Need this for your business?
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  We can turn the same strategy into your website, SEO content,
                  landing pages, and automation.
                </p>
                <Link
                  to="/#contact"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
                >
                  Start a project
                  <ArrowRight size={16} />
                </Link>
              </div>

              <div className="rounded-lg border border-border bg-card/60 p-6">
                <h2 className="font-heading text-xl font-semibold">
                  Related guides
                </h2>
                <div className="mt-5 space-y-4">
                  {relatedPosts.map((related) => (
                    <Link
                      key={related.slug}
                      to={`/blog/${related.slug}`}
                      className="block rounded-lg border border-border bg-background/45 p-4 transition hover:border-primary/40"
                    >
                      <span className="text-xs font-medium text-accent">
                        {related.category}
                      </span>
                      <span className="mt-2 block text-sm font-semibold leading-6">
                        {related.title}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default BlogPost;
