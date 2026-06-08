import { ExternalLink, Sparkles, Search } from "lucide-react";
import { useState } from "react";

const tools = [
  {
    title: "Pinterest Video Downloader",
    category: "Utility Tool",
    description:
      "Download Pinterest videos in HD quality without watermark in seconds.",
    link: "https://pinsavefree.vercel.app/",
    thumbnail: "./src/assets/Pinsavefree.png",
  },
];

const Tools = () => {
  const [search, setSearch] = useState("");

  const filteredTools = tools.filter((tool) =>
    tool.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <section className="bg-background text-foreground py-24 min-h-screen">
      <div className="container mx-auto px-6">
        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm text-accent uppercase tracking-widest mb-3">
            Our Tools
          </p>

          <h1 className="text-4xl md:text-5xl font-heading font-bold">
            Explore Powerful <span className="text-gradient">Tools</span>
          </h1>

          <p className="mt-4 text-muted-foreground">
            A collection of smart tools built to save time, automate workflows,
            and help creators & businesses grow faster.
          </p>
        </div>

        {/* SEARCH BAR */}
        <div className="max-w-xl mx-auto mb-12 relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={18}
          />
          <input
            type="text"
            placeholder="Search tools..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-card border border-border focus:outline-none focus:border-primary"
          />
        </div>

        {/* TOOLS GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTools.map((tool, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-border bg-card/50 overflow-hidden hover:border-primary/40 transition-all duration-300"
            >
              {/* THUMBNAIL */}
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={tool.thumbnail}
                  alt={tool.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <a
                    href={tool.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/90 text-black px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2"
                  >
                    View Tool <ExternalLink size={16} />
                  </a>
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-6">
                <span className="text-xs text-accent uppercase tracking-wider">
                  {tool.category}
                </span>

                <h3 className="text-lg font-heading font-semibold mt-2">
                  {tool.title}
                </h3>

                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {tool.description}
                </p>

                <a
                  href={tool.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm text-primary font-medium"
                >
                  Open Tool <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {filteredTools.length === 0 && (
          <div className="text-center mt-20">
            <Sparkles
              className="mx-auto text-muted-foreground mb-4"
              size={32}
            />
            <p className="text-muted-foreground">
              No tools found. Try a different keyword.
            </p>
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-24">
          <h2 className="text-2xl font-semibold">
            Want a Custom Tool for Your Business?
          </h2>

          <p className="text-muted-foreground mt-2">
            We build custom tools that automate your business workflows.
          </p>

          <a
            href="/contact"
            className="inline-block mt-6 px-8 py-3 rounded-xl bg-gradient-primary text-primary-foreground font-semibold hover:opacity-90 transition"
          >
            Get Custom Tool
          </a>
        </div>
      </div>
    </section>
  );
};

export default Tools;
