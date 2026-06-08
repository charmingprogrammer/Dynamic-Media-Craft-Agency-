import {
  Globe,
  Smartphone,
  Palette,
  Code2,
  BarChart3,
  Shield,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Custom websites built with cutting-edge technologies. Responsive, fast, and optimized for conversions.",
  },
  {
    icon: Smartphone,
    title: "App Development",
    description:
      "Native and cross-platform mobile apps that deliver seamless user experiences on iOS and Android.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "User-centered design that combines aesthetics with functionality to create intuitive digital products.",
  },
  {
    icon: Code2,
    title: "Custom Software",
    description:
      "Tailored software solutions engineered to automate processes and solve complex business challenges.",
  },
  {
    icon: BarChart3,
    title: "Digital Strategy",
    description:
      "Data-driven strategies to maximize your online presence, increase traffic, and boost revenue.",
  },
  {
    icon: Shield,
    title: "Maintenance & Support",
    description:
      "Ongoing technical support, security updates, and performance optimization to keep you running smoothly.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />
      <div className="absolute -top-16 -left-10 w-72 h-72 bg-primary/20 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-accent/20 blur-[120px] rounded-full animate-pulse delay-1000" />
      <div className="container relative mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-accent uppercase tracking-widest mb-3">
            What We Do
          </p>
          <h2 className="text-3xl md:text-5xl font-heading font-bold">
            Services We <span className="text-gradient">Offer</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            End-to-end digital solutions designed to transform your ideas into
            powerful, scalable products.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group p-8 rounded-2xl border border-border bg-card/50 hover:bg-card hover:border-primary/30 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon size={22} className="text-primary-foreground" />
              </div>
              <h3 className="text-xl font-heading font-semibold mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
