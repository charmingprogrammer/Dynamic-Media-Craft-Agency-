import { motion } from "framer-motion";
import {
  Check,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  BadgeCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const pricingPlans = [
  {
    title: "Starter Presence",
    subtitle: "Perfect for local businesses & personal brands",
    price: "₹14,999",
    badge: "Best For Beginners",
    description:
      "Build a professional online presence that earns trust and helps customers contact you instantly.",
    features: [
      "Modern premium website",
      "Mobile responsive design",
      "WhatsApp integration",
      "Fast loading speed",
      "Basic SEO setup",
      "Google indexing",
      "Contact forms",
      "Hosting guidance",
      "1 month free support",
    ],
    button: "Launch Your Brand",
    popular: false,
  },

  {
    title: "Growth Engine",
    subtitle: "For businesses focused on leads & growth",
    price: "₹49,999",
    badge: "Most Popular",
    description:
      "A conversion-focused business website designed to generate leads, improve branding, and grow your business online.",
    features: [
      "Custom UI/UX design",
      "Lead generation sections",
      "Premium animations",
      "Advanced SEO structure",
      "Blog system",
      "Analytics integration",
      "Speed optimization",
      "WhatsApp automation",
      "Testimonials & trust sections",
      "CMS/dashboard",
      "3 months priority support",
    ],
    button: "Grow My Business",
    popular: true,
  },

  {
    title: "Authority Brand",
    subtitle: "Built for premium brands & startups",
    price: "₹1,49,999",
    badge: "Premium",
    description:
      "High-performance digital experience engineered for serious businesses that want authority, scale, and conversion.",
    features: [
      "Advanced custom design",
      "Brand strategy",
      "Funnel architecture",
      "CRM integrations",
      "AI automation",
      "Performance optimization",
      "Advanced animations",
      "Conversion optimization",
      "Custom integrations",
      "Dedicated support",
      "Growth consultation",
    ],
    button: "Scale My Brand",
    popular: false,
  },
];

const Pricing = () => {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden py-24 bg-background"
    >
      <div className="container relative z-10 mx-auto px-6">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-sm font-medium text-accent uppercase tracking-widest mb-3">
            Our Pricing
          </p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold">
            Simple, Transparent <span className="text-gradient">Pricing</span>
          </h1>
          <p className="text-muted-foreground mt-4">
            No contracts. No hidden charges. Pay for results, not promises.
          </p>
        </motion.div>

        {/* TRUST BAR */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          {[
            "No Hidden Charges",
            "Mobile Optimized",
            "Fast Delivery",
            "SEO Ready",
            "WhatsApp Integrated",
          ].map((item, i) => (
            <div
              key={i}
              className="glass border border-border rounded-full px-5 py-3 text-sm text-muted-foreground"
            >
              {item}
            </div>
          ))}
        </motion.div>

        {/* PRICING CARDS */}
        <div className="grid lg:grid-cols-3 gap-8 mt-20">
          {pricingPlans.map((plan, index) => (
            <PricingCard key={index} {...plan} />
          ))}
        </div>

        {/* GUARANTEE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass border border-border rounded-3xl p-10 mt-24 max-w-5xl mx-auto"
        >
          <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="text-primary" />
                <span className="font-semibold">
                  Our Business Growth Promise
                </span>
              </div>

              <h3 className="text-3xl font-bold leading-tight">
                Designed To Build Trust, Generate Leads & Grow Your Brand
              </h3>

              <p className="text-muted-foreground mt-4 max-w-2xl">
                Every project is crafted with a strong focus on conversion,
                speed, branding, and user experience — not just design.
              </p>
            </div>

            <Link
              to="/contact"
              className="bg-gradient-primary whitespace-nowrap text-primary-foreground px-8 py-4 rounded-2xl font-semibold flex items-center gap-2 hover:scale-105 transition"
            >
              Book Free Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* PROCESS */}
        <div className="mt-28">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold">
              Simple Process. Powerful Results.
            </h2>

            <p className="text-muted-foreground mt-4">
              We keep everything transparent and easy from day one.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: <BadgeCheck />,
                title: "Discovery Call",
                desc: "We understand your business goals & requirements.",
              },
              {
                icon: <Zap />,
                title: "Strategy & Design",
                desc: "We plan the structure focused on growth & conversion.",
              },
              {
                icon: <Sparkles />,
                title: "Development",
                desc: "Your website is built with modern technology & speed.",
              },
              {
                icon: <ShieldCheck />,
                title: "Launch & Support",
                desc: "We launch, optimize & support your business growth.",
              },
            ].map((step, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                className="glass border border-border rounded-2xl p-7"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-5">
                  {step.icon}
                </div>

                <h3 className="font-bold text-lg">{step.title}</h3>

                <p className="text-muted-foreground text-sm mt-3 leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-4xl mx-auto mt-28">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-5">
            {[
              {
                q: "How long does it take to build the website?",
                a: "Most projects are completed within 7–21 days depending on complexity.",
              },
              {
                q: "Will my website work properly on mobile devices?",
                a: "Yes. Every website is fully optimized for phones, tablets, and desktops.",
              },
              {
                q: "Do you provide support after launch?",
                a: "Absolutely. We provide post-launch support and maintenance options.",
              },
              {
                q: "Can I upgrade my package later?",
                a: "Yes. You can upgrade anytime as your business grows.",
              },
            ].map((faq, i) => (
              <div
                key={i}
                className="glass border border-border rounded-2xl p-6"
              >
                <h3 className="font-semibold text-lg">{faq.q}</h3>
                <p className="text-muted-foreground mt-3">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* CARD */

const PricingCard = ({
  title,
  subtitle,
  price,
  badge,
  description,
  features,
  button,
  popular,
}: any) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className={`relative overflow-hidden rounded-3xl border ${
        popular ? "border-primary scale-[1.03]" : "border-border"
      } bg-card/60 backdrop-blur-xl p-8`}
    >
      {/* POPULAR BADGE */}
      {popular && (
        <div className="absolute top-5 right-5 bg-gradient-primary text-primary-foreground text-xs px-3 py-1 rounded-full font-semibold">
          MOST POPULAR
        </div>
      )}

      <div className="mb-6">
        <div className="inline-flex items-center gap-2 text-xs border border-border px-3 py-1 rounded-full text-muted-foreground mb-5">
          {badge}
        </div>

        <h3 className="text-3xl font-bold">{title}</h3>

        <p className="text-muted-foreground mt-2">{subtitle}</p>
      </div>

      <div className="mb-6">
        <span className="text-5xl font-bold">{price}</span>

        <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
          {description}
        </p>
      </div>

      <div className="space-y-4 mb-8">
        {features.map((feature: string, i: number) => (
          <div key={i} className="flex items-start gap-3">
            <div className="mt-1">
              <Check className="w-4 h-4 text-primary" />
            </div>

            <p className="text-sm text-muted-foreground">{feature}</p>
          </div>
        ))}
      </div>

      <Link
        to="/contact"
        className={`w-full py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
          popular
            ? "bg-gradient-primary text-primary-foreground hover:scale-[1.02]"
            : "border border-border hover:bg-muted"
        }`}
      >
        {button}
        <ArrowRight className="w-4 h-4" />
      </Link>
    </motion.div>
  );
};

export default Pricing;
