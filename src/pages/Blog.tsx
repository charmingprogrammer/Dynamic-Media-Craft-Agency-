import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Clock,
  Layers3,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { blogPosts } from "@/data/blogPosts";

const Blog = () => {
  const [query, setQuery] = useState("");
  const [activeTopic, setActiveTopic] = useState("All");
  const topics = [
    "All",
    ...Array.from(new Set(blogPosts.map((post) => post.category))),
  ];

  const filteredPosts = useMemo(() => {
    const value = query.trim().toLowerCase();

    return blogPosts.filter((post) => {
      const topicMatch = activeTopic === "All" || post.category === activeTopic;
      const searchMatch =
        !value ||
        [
          post.title,
          post.description,
          post.excerpt,
          post.category,
          ...post.keywords,
        ]
          .join(" ")
          .toLowerCase()
          .includes(value);

      return topicMatch && searchMatch;
    });
  }, [activeTopic, query]);

  const featuredPost = filteredPosts[0] ?? blogPosts[0];
  const articlePosts = filteredPosts.filter(
    (post) => post.slug !== featuredPost.slug,
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Dynamic Media Craft Blog",
    url: "https://dynamicmediacraft.com/blog",
    publisher: {
      "@type": "Organization",
      name: "Dynamic Media Craft",
      url: "https://dynamicmediacraft.com",
      logo: "https://dynamicmediacraft.com/logo.png",
    },
    blogPost: blogPosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `https://dynamicmediacraft.com/blog/${post.slug}`,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      description: post.description,
    })),
  };

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Digital Growth Blog | Dynamic Media Craft"
        description="SEO, website development, automation, and digital marketing guides for businesses that want better visibility, leads, and growth."
        canonicalPath="/blog"
        keywords={[
          "digital marketing blog India",
          "website development blog",
          "SEO tips for small business",
          "Dynamic Media Craft blog",
        ]}
        jsonLd={jsonLd}
      />
      <main>
        <section className="relative overflow-hidden border-b border-border">
          <div className="absolute inset-0 hero-grid opacity-12" />
          <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-primary/50 to-transparent" />
          <div className="absolute right-8 top-10 hidden h-40 w-40 rounded-full border border-primary/20 lg:block" />
          <div className="absolute bottom-10 left-10 hidden h-24 w-24 rounded-full border border-accent/20 lg:block" />

          <div className="container relative mx-auto px-6 py-14 md:py-20">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-end">
              <div>
                <Link
                  to="/"
                  className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-primary"
                >
                  <ArrowRight size={16} className="rotate-180" />
                  Back to Dynamic Media Craft
                </Link>

                <h1 className="max-w-5xl font-heading text-4xl font-bold leading-[1.04] md:text-7xl">
                  Strategy notes for brands that want better traffic, trust, and
                  leads.
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
                  Explore practical guides on websites, SEO, automation,
                  content, and digital systems written for business owners who
                  want decisions, not noise.
                </p>

                <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
                  {[
                    { value: blogPosts.length, label: "expert guides" },
                    { value: topics.length - 1, label: "growth topics" },
                    { value: "24h", label: "project response" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-border bg-card/55 p-4"
                    >
                      <span className="font-heading text-2xl font-bold text-gradient">
                        {stat.value}
                      </span>
                      <span className="mt-1 block text-xs uppercase tracking-widest text-muted-foreground">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="rounded-2xl border border-border bg-card/70 p-5 backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-border pb-5">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Layers3 size={17} className="text-primary" />
                    Featured signal
                  </span>
                  <TrendingUp size={18} className="text-accent" />
                </div>
                <div className="py-6">
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-accent">
                    {featuredPost.category}
                  </span>
                  <h2 className="mt-4 font-heading text-2xl font-semibold leading-tight">
                    {featuredPost.title}
                  </h2>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">
                    {featuredPost.excerpt}
                  </p>
                </div>
                <Link
                  to={`/blog/${featuredPost.slug}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
                >
                  Read featured guide
                  <ArrowRight size={16} />
                </Link>
              </aside>
            </div>

            <div className="mt-10 rounded-2xl border border-border bg-card/75 p-2 shadow-2xl shadow-black/20 backdrop-blur-xl">
              <div className="grid gap-2 lg:grid-cols-[1fr_auto] lg:items-center">
                <label className="block">
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search by topic, keyword, or service..."
                    className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </label>

                <div className="flex flex-wrap gap-2">
                  {topics.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setActiveTopic(topic)}
                      className={`inline-flex h-11 items-center rounded-lg border px-3 text-sm font-medium transition ${
                        activeTopic === topic
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground"
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-6 py-16">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-accent">
                Editor's pick
              </p>
              <h2 className="mt-2 font-heading text-3xl font-semibold">
                Start with the most useful guide
              </h2>
            </div>
            <p className="text-sm text-muted-foreground">
              Showing {filteredPosts.length} article
              {filteredPosts.length === 1 ? "" : "s"}
            </p>
          </div>

          <article className="group overflow-hidden rounded-lg border border-border bg-card/70 transition hover:border-primary/40">
            <div className="grid lg:grid-cols-[420px_1fr]">
              <div className="relative min-h-[320px] overflow-hidden border-b border-border bg-background lg:border-b-0 lg:border-r">
                <div className="absolute inset-0 signal-mesh opacity-40" />
                <div className="relative flex h-full min-h-[320px] flex-col justify-between p-8">
                  <span className="w-fit rounded-full border border-border bg-card/80 px-3 py-1 text-xs font-medium text-accent">
                    {featuredPost.category}
                  </span>
                  <div>
                    <BookOpen size={34} className="mb-5 text-primary" />
                    <span className="block font-heading text-6xl font-bold text-gradient">
                      {featuredPost.hero.stat}
                    </span>
                    <span className="mt-2 block text-sm text-muted-foreground">
                      {featuredPost.hero.statLabel}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-7 md:p-10">
                <div className="mb-5 flex flex-wrap gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays size={14} className="text-primary" />
                    {new Date(featuredPost.publishedAt).toLocaleDateString(
                      "en-IN",
                      { day: "numeric", month: "short", year: "numeric" },
                    )}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Clock size={14} className="text-primary" />
                    {featuredPost.readingTime}
                  </span>
                </div>
                <h3 className="font-heading text-3xl font-semibold leading-tight md:text-5xl">
                  <Link
                    to={`/blog/${featuredPost.slug}`}
                    className="transition hover:text-primary"
                  >
                    {featuredPost.title}
                  </Link>
                </h3>
                <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground">
                  {featuredPost.excerpt}
                </p>
                <Link
                  to={`/blog/${featuredPost.slug}`}
                  className="mt-8 inline-flex items-center gap-2 rounded-lg bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5"
                >
                  Read guide
                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </article>

          <div className="mt-14 grid auto-rows-[minmax(220px,auto)] gap-5 md:grid-cols-2 xl:grid-cols-4">
            {articlePosts.map((post, index) => (
              <article
                key={post.slug}
                className={`group relative flex min-h-[360px] flex-col overflow-hidden rounded-2xl border border-border bg-card/55 transition duration-500 hover:-translate-y-1 hover:border-primary/45 hover:bg-card ${
                  index % 7 === 0
                    ? "md:col-span-2 xl:col-span-2 xl:min-h-[420px]"
                    : index % 5 === 0
                      ? "xl:col-span-2 xl:min-h-[420px]"
                      : ""
                }`}
              >
                <div className="absolute inset-0 hero-grid opacity-10" />
                <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-primary/15 to-transparent opacity-0 transition group-hover:opacity-100" />

                <div
                  className={`relative border-b border-border bg-background/70 ${
                    index % 7 === 0 ? "min-h-[190px]" : "min-h-[150px]"
                  }`}
                >
                  <div className="absolute inset-0 signal-mesh opacity-35" />
                  <div className="relative flex h-full min-h-[inherit] flex-col justify-between p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-accent">
                        {post.category}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="mt-8 flex items-end justify-between gap-4">
                      <span className="font-heading text-5xl font-bold text-gradient">
                        {post.hero.stat}
                      </span>
                      <span className="max-w-[140px] text-right text-xs leading-5 text-muted-foreground">
                        {post.hero.statLabel}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="relative flex flex-1 flex-col p-6">
                  <div className="mb-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                      <CalendarDays size={14} className="text-primary" />
                      {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Clock size={14} className="text-primary" />
                      {post.readingTime}
                    </span>
                  </div>

                  <h3
                    className={`font-heading font-semibold leading-tight ${
                      index % 7 === 0 ? "text-3xl md:text-4xl" : "text-2xl"
                    }`}
                  >
                    <Link
                      to={`/blog/${post.slug}`}
                      className="transition hover:text-primary"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-4 flex-1 text-sm leading-7 text-muted-foreground">
                    {post.excerpt}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {post.keywords.slice(0, index % 7 === 0 ? 4 : 2).map((keyword) => (
                      <span
                        key={keyword}
                        className="rounded-full border border-border bg-background/55 px-3 py-1 text-xs text-muted-foreground"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg border border-border bg-background/60 px-4 py-2 text-sm font-semibold text-primary transition hover:border-primary/50"
                  >
                    Read article
                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="rounded-lg border border-border bg-card/60 p-10 text-center">
              <h2 className="font-heading text-2xl font-semibold">
                No articles found
              </h2>
              <p className="mt-3 text-muted-foreground">
                Try a different keyword or choose another category.
              </p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
