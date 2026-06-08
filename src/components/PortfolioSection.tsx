import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

import project1 from "../assets/project-1.png";
import project2 from "../assets/project-2.png";
import project3 from "../assets/project-3.png";
import project4 from "../assets/project-4.png";
import project5 from "../assets/project-5.png";

const projects = [
  {
    title: "Bike Agency Web Application",
    category: "Inventory Website",
    description:
      "A focused bike agency experience with availability, enquiry paths, and a cleaner buying journey.",
    link: "https://bike-agency-1b0247ka2-mpcfanda-4073s-projects.vercel.app/",
    image: project1,
    client: "Startup Founder",
    result: "Better enquiry flow",
    highlight: "Live in 7 days",
  },
  {
    title: "Katra Mall Mobile App",
    category: "Commerce App",
    description:
      "A quick-commerce style mobile app for food and grocery discovery, ordering, and customer convenience.",
    link: "https://drive.google.com/file/d/1QqDunm6u2sAxxy_T8OPtbIKYNIVVU46R/view?usp=sharing",
    image: project2,
    client: "E-commerce Brand",
    result: "MVP-ready flow",
    highlight: "Faster delivery",
  },
  {
    title: "Manoarya Coaching Website",
    category: "Education Website",
    description:
      "A coaching website built to present classes, trust, and student enquiries with a professional presence.",
    link: "https://charmingprogrammer.github.io/Manoarya/MCC/",
    image: project3,
    client: "Coaching Teacher",
    result: "Local credibility",
    highlight: "Live in 5 days",
  },
  {
    title: "Pinterest Video Downloader",
    category: "Web Tool",
    description:
      "A lightweight utility tool built for fast task completion and clean search intent.",
    link: "https://pinsavefree.vercel.app/",
    image: project4,
    client: "Personal Project",
    result: "Search-led utility",
    highlight: "Built in 1 day",
  },
  {
    title: "Content Magic Lab",
    category: "SaaS Platform",
    description:
      "An AI content SaaS MVP with a product-led interface for marketers and creators.",
    link: "https://contentmagiclab.com/",
    image: project5,
    client: "SaaS Startup",
    result: "MVP launched",
    highlight: "Built in 2 weeks",
  },
];

const PortfolioSection = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 400;

      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden">
      {/* Hide Scrollbar */}
      <style>{`
        .portfolio-scroll {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .portfolio-scroll::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background" />

      <div className="container relative mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-12 flex-wrap gap-6">
          <div>
            <p className="text-sm font-medium text-accent uppercase tracking-widest mb-3">
              Proof
            </p>

            <h2 className="text-3xl md:text-5xl font-heading font-bold">
              Recent builds with{" "}
              <span className="text-gradient">business intent</span>
            </h2>

            <p className="mt-4 text-muted-foreground max-w-xl">
              A selection of websites, apps, tools, and SaaS products built for
              trust, speed, usability, and clearer conversion paths.
            </p>
          </div>

          {/* Slide Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              className="w-12 h-12 rounded-lg border border-border bg-card/60 backdrop-blur-md flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              onClick={() => scroll("right")}
              className="w-12 h-12 rounded-lg border border-border bg-card/60 backdrop-blur-md flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>

        {/* Scroll Area */}
        <div
          ref={scrollRef}
          className="portfolio-scroll overflow-x-auto overflow-y-hidden scroll-smooth"
        >
          <div className="flex w-max gap-6">
            {projects.map((project) => {
              const isExternal = project.link.startsWith("http");

              return (
                <a
                  key={project.title}
                  href={project.link}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="group block w-[82vw] max-w-[380px] shrink-0 overflow-hidden rounded-lg border border-border bg-card/50 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-2xl sm:w-[360px]"
                >
                  {/* Thumbnail */}
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500"></div>

                    {/* Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                        <ExternalLink size={24} className="text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <span className="text-xs font-medium text-accent uppercase tracking-wider">
                      {project.category}
                    </span>

                    <h3 className="text-xl font-heading font-semibold mt-2">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2 text-xs">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary">
                        {project.client}
                      </span>

                      <span className="px-3 py-1 rounded-full bg-accent/10 text-accent">
                        {project.result}
                      </span>

                      <span className="px-3 py-1 rounded-full bg-muted text-foreground">
                        {project.highlight}
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
