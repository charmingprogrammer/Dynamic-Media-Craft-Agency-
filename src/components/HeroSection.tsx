import { CSSProperties, MouseEvent, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Layers3,
  MousePointer2,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";

const stats = [
  { value: "15+", label: "Projects Delivered" },
  { value: "10+", label: "Happy Clients" },
  { value: "4+", label: "Years Experience" },
  { value: "99%", label: "Client Satisfaction" },
];

const proofPoints = [
  "Conversion-focused design",
  "Responsive development",
  "Launch and support",
];

const serviceTags = ["Websites", "Apps", "Automation", "Strategy"];

const HeroSection = () => {
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();

    setMouse({
      x: (event.clientX - bounds.left) / bounds.width,
      y: (event.clientY - bounds.top) / bounds.height,
    });
  };

  const heroStyle = {
    "--mouse-x": `${mouse.x * 100}%`,
    "--mouse-y": `${mouse.y * 100}%`,
  } as CSSProperties;

  const parallax = (strength: number) =>
    `translate3d(${(mouse.x - 0.5) * strength}px, ${
      (mouse.y - 0.5) * strength
    }px, 0)`;

  return (
    <section
      className="relative min-h-screen overflow-hidden mt-[-25px]"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouse({ x: 0.5, y: 0.5 })}
      style={heroStyle}
    >
      <div className="absolute inset-0">
        <div className="hero-grid absolute inset-0 opacity-30" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_var(--mouse-x)_var(--mouse-y),hsl(var(--primary)/0.22),transparent_34rem)] " />
      </div>

      <div className="container relative mx-auto grid min-h-screen items-center gap-14 px-6 pt-32 pb-20 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="max-w-3xl">
          {/* <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 text-sm text-muted-foreground backdrop-blur">
            <Sparkles size={14} className="text-accent" />
            Trusted by top brands
          </div> */}
          <h1 className="animate-fade-up-delay-1 mt-8 text-4xl font-heading font-bold leading-tight sm:text-5xl md:text-7xl">
            We Build{" "}
            <span className="relative inline-block">
              <span className="text-gradient">Digital Experiences</span>
              <span className="hero-underline absolute -bottom-2 left-0 h-px w-full bg-gradient-primary" />
            </span>{" "}
            That Matter
          </h1>

          <p className="animate-fade-up-delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            We build fast, modern websites and mobile apps that help businesses
            grow, connect with customers, and stay ahead of the competition.
          </p>

          <div className="animate-fade-up-delay-3 mt-9 flex flex-wrap gap-3">
            {proofPoints.map((point) => (
              <span
                key={point}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/45 px-4 py-2 text-sm text-muted-foreground"
              >
                <CheckCircle2 size={16} className="text-accent" />
                {point}
              </span>
            ))}
          </div>

          <div className="animate-fade-up-delay-3 mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-primary px-8 py-4 text-base font-semibold text-primary-foreground glow-primary transition duration-300 hover:-translate-y-0.5 hover:opacity-95"
            >
              Start Your Project
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center rounded-xl border border-border px-8 py-4 text-base font-semibold text-foreground transition-colors hover:bg-card"
            >
              View Our Work
            </a>
          </div>
        </div>

        <div
          className="animate-fade-up-delay-2 relative mx-auto w-full max-w-xl"
          style={{ transform: parallax(14) }}
        >
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card/70 p-5 shadow-2xl backdrop-blur">
            <div className="hero-scan absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-primary/20 to-transparent" />

            <div className="relative flex items-center justify-between border-b border-border pb-5">
              <div>
                <p className="text-xs uppercase tracking-widest text-accent">
                  Live Build System
                </p>
                <h2 className="mt-2 text-xl font-heading font-semibold">
                  Brand Growth Console
                </h2>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                <MousePointer2 size={20} className="text-primary" />
              </div>
            </div>

            <div className="relative mt-6 grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Layers3,
                  label: "Design System",
                  value: "Pixel-ready",
                },
                {
                  icon: Zap,
                  label: "Performance",
                  value: "Fast load",
                },
                {
                  icon: TrendingUp,
                  label: "Growth Flow",
                  value: "Lead-focused",
                },
                {
                  icon: Sparkles,
                  label: "Launch Polish",
                  value: "Premium feel",
                },
              ].map((item, index) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-border bg-background/70 p-4"
                  style={{
                    animationDelay: `${index * 0.2}s`,
                    transform: parallax(6 + index * 2),
                  }}
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <item.icon size={18} className="text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  <p className="mt-1 font-heading text-lg font-semibold">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="relative mt-5 rounded-xl border border-border bg-background/70 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Project Momentum
                </span>
                <span className="text-sm font-semibold text-accent">92%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div className="hero-progress h-full rounded-full bg-gradient-primary" />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {serviceTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-border bg-card/45 p-5 text-center backdrop-blur"
              >
                <div className="text-3xl font-heading font-bold text-gradient md:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
