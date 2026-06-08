import { CheckCircle2, Sparkles } from "lucide-react";

const strengths = [
  "We care about leads, trust, mobile experience, speed, seo, branding, conversions.",
  "Transparent communication & reporting every chunks",
  "Scalable & maintainable code for long-term growth",
  "Post-launch support & optimization ",
];

const processSteps = [
  { num: "01", text: "Discover" },
  { num: "02", text: "Design" },
  { num: "03", text: "Develop" },
  { num: "04", text: "Deploy" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Visual */}
          <div className="relative flex justify-center">
            {/* Glow Effects */}
            <div className="absolute -top-16 -left-10 w-72 h-72 bg-primary/20 blur-[120px] rounded-full animate-pulse" />
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-accent/20 blur-[120px] rounded-full animate-pulse delay-1000" />

            {/* Main Card */}
            <div className="relative w-full max-w-[540px] aspect-square rounded-[36px] border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-2xl overflow-hidden shadow-2xl">
              {/* Animated Grid Background */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:40px_40px]" />
              </div>

              {/* Floating Ring */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[320px] h-[320px] rounded-full border border-primary/20 animate-[spin_18s_linear_infinite]" />
              </div>

              {/* Steps */}
              <div className="relative z-10 h-full flex items-center justify-center p-8">
                <div className="grid grid-cols-2 gap-6 w-full max-w-md">
                  {processSteps.map((step, index) => (
                    <div
                      key={step.num}
                      className={`group relative rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-7 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:bg-primary/[0.08]`}
                    >
                      {/* Hover Glow */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/20 to-accent/10" />

                      {/* Number */}
                      <div className="relative z-10">
                        <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                          {step.num}
                        </span>

                        <div className="mt-5 flex items-center gap-2">
                          <p className="text-sm text-muted-foreground font-medium tracking-wide uppercase">
                            {step.text}
                          </p>
                        </div>
                      </div>

                      {/* Corner Dot */}
                      <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-primary/60 animate-ping" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background/60 to-transparent" />
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-sm font-medium text-accent uppercase tracking-widest mb-3">
              Why Choose Us
            </p>
            <h2 className="text-3xl md:text-5xl font-heading font-bold leading-tight">
              We build your{" "}
              <span className="text-gradient">Online Presence</span> to achieve
              {/* Underline this text */}
              <span className="relative inline-block">
                <span>real results</span>
              </span>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              We specialize in creating fast, modern websites and mobile apps
              that help businesses grow, connect with customers, and stay ahead
              of the competition.
            </p>

            <div className="mt-8 space-y-4">
              {strengths.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-accent shrink-0" />
                  <span className="text-sm text-foreground">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-block mt-10 bg-gradient-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity"
            >
              Let's Work Together
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
