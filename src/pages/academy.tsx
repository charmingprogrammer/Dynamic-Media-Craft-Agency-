import React, {
  CSSProperties,
  MouseEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowRight,
  ArrowUp,
  BadgeCheck,
  BookOpen,
  BrainCircuit,
  BriefcaseBusiness,
  CalendarClock,
  Check,
  ChevronRight,
  Code2,
  Cpu,
  Facebook,
  GraduationCap,
  Instagram,
  Laptop,
  Layers3,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MonitorSmartphone,
  Phone,
  PlayCircle,
  Rocket,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Trophy,
  UserCheck,
  Users,
  Video,
  WandSparkles,
  X,
  Youtube,
  Zap,
  type LucideIcon,
} from "lucide-react";

type Course = {
  title: string;
  icon: LucideIcon;
  description: string;
  color: string;
  features: string[];
  plans: {
    name: string;
    price: string;
    timeline: string;
    popular?: boolean;
  }[];
};

const navLinks = [
  { label: "Courses", href: "#courses" },
  { label: "Program", href: "#program" },
  { label: "Pricing", href: "#pricing" },
  { label: "Workshop", href: "#workshop" },
  { label: "FAQ", href: "#faq" },
];

const heroFeatures = [
  "Live Practical Classes",
  "Real Projects",
  "AI-Powered Learning",
  "Offline + Online Classes",
  "Portfolio Building",
  "Career Guidance",
];

const trustCards = [
  {
    icon: Rocket,
    title: "Real Projects",
    text: "Build websites, apps, content systems, and portfolio pieces from day one.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Industry Skills",
    text: "Learn workflows used by developers, creators, founders, and freelancers.",
  },
  {
    icon: BrainCircuit,
    title: "AI Powered Learning",
    text: "Use modern AI tools to speed up coding, design, editing, and ideation.",
  },
  {
    icon: GraduationCap,
    title: "Beginner Friendly",
    text: "Designed for school students, college students, and first-time builders.",
  },
  {
    icon: Target,
    title: "Career Focused",
    text: "Every module points toward employable skills, freelancing, and confidence.",
  },
  {
    icon: UserCheck,
    title: "Mentorship Support",
    text: "Get guided reviews, doubt clearing, and direction from practical mentors.",
  },
];

const courses: Course[] = [
  {
    title: "Website Development with AI",
    icon: Code2,
    description:
      "Learn to build responsive websites with AI-assisted coding, React basics, and deployment-ready projects.",
    color: "from-blue-500/30 via-cyan-400/10 to-purple-500/20",
    features: [
      "HTML",
      "CSS",
      "JavaScript",
      "React Basics",
      "AI Assisted Coding",
      "Portfolio Projects",
      "Deployment",
    ],
    plans: [
      { name: "Starter Plan", price: "₹4,999", timeline: "1.5 Months" },
      {
        name: "Pro Plan",
        price: "₹7,999",
        timeline: "3 Months",
        popular: true,
      },
      { name: "Elite Mentorship", price: "₹14,999", timeline: "4 Months" },
    ],
  },
  {
    title: "App Development with AI",
    icon: MonitorSmartphone,
    description:
      "Create app concepts, mobile interfaces, API-connected products, and AI-assisted app workflows.",
    color: "from-purple-500/30 via-fuchsia-400/10 to-blue-500/20",
    features: [
      "AI App Building",
      "Mobile UI Design",
      "APIs",
      "Real Projects",
      "App Deployment",
      "AI Workflow",
    ],
    plans: [
      { name: "Starter Plan", price: "₹6,999", timeline: "2 Months" },
      {
        name: "Pro Plan",
        price: "₹11,999",
        timeline: "4 Months",
        popular: true,
      },
      { name: "Elite Mentorship", price: "₹19,999", timeline: "6 Months" },
    ],
  },
  {
    title: "Content Creation with AI",
    icon: Video,
    description:
      "Use AI for short-form video, thumbnails, branding, monetization strategy, and creator workflows.",
    color: "from-cyan-400/25 via-violet-500/10 to-pink-500/20",
    features: [
      "AI Video Editing",
      "Shorts Creation",
      "Canva AI",
      "Thumbnail Design",
      "Viral Content Strategy",
      "Branding",
      "Monetization",
    ],
    plans: [
      { name: "Starter Plan", price: "₹3,999", timeline: "1 Month" },
      {
        name: "Pro Plan",
        price: "₹6,999",
        timeline: "2 Months",
        popular: true,
      },
      { name: "Elite Mentorship", price: "₹12,999", timeline: "3 Months" },
    ],
  },
];

const whyChoose = [
  { icon: Laptop, title: "Practical Learning" },
  { icon: WandSparkles, title: "Learn with AI" },
  { icon: ShieldCheck, title: "Beginner Friendly" },
  { icon: Layers3, title: "Real World Projects" },
  { icon: Target, title: "Career Guidance" },
  { icon: Cpu, title: "Modern Skills" },
  { icon: UserCheck, title: "Personal Mentorship" },
  { icon: Rocket, title: "Future Ready Education" },
];

const journey = [
  "Join Program",
  "Learn Skills",
  "Build Projects",
  "Create Portfolio",
  "Start Freelancing",
  "Grow Career",
];

const testimonials = [
  {
    name: "Ankit Kumar",
    role: "BCA 1st Year Student",
    city: "Muzaffarpur, Bihar",
    course: "Website Development with AI",
    outcome: "Built a personal portfolio and a coaching institute landing page",
    feedback:
      "Before joining, I only knew basic HTML from YouTube. The live project classes helped me understand layout, React basics, and how to use AI for debugging without blindly copying code. My portfolio was the first project I could confidently show to seniors.",
  },
  {
    name: "Priya Singh",
    role: "Class 12 Student & Creator",
    city: "Darbhanga, Bihar",
    course: "Content Creation with AI",
    outcome: "Created a 30-day shorts plan with thumbnails and brand kit",
    feedback:
      "I was posting randomly and my thumbnails looked different every time. After the sessions, I learned how to plan shorts, make clean thumbnails in Canva, and use AI for hooks and scripts. Now my page looks much more consistent.",
  },
  {
    name: "Rahul Verma",
    role: "Diploma Student",
    city: "Patna, Bihar",
    course: "AI Creator & Development Program",
    outcome: "Prepared a website, app screen flow, and client-ready pitch deck",
    feedback:
      "The best part was not just learning tools, but connecting everything together. I made a website, app UI flow, and content samples for one business idea. That gave me something practical to discuss with my first local client.",
  },
];

const faqs = [
  {
    question: "Is this beginner friendly?",
    answer:
      "Yes. The programs start from fundamentals and gradually move into AI workflows, projects, and portfolio building.",
  },
  {
    question: "Do I need coding experience?",
    answer:
      "No coding experience is required for starter batches. Pro and mentorship tracks include deeper project work with guided practice.",
  },
  {
    question: "Will I get certificates?",
    answer:
      "Yes, students receive completion certificates after finishing classes, assignments, and required practical projects.",
  },
  {
    question: "Are classes online or offline?",
    answer:
      "Both online and offline batches are available. Offline seats depend on batch capacity and city availability.",
  },
  {
    question: "What projects will I build?",
    answer:
      "Depending on the course, you can build portfolio websites, landing pages, AI app prototypes, APIs, creator kits, thumbnails, reels plans, and capstone projects.",
  },
  {
    question: "Is EMI available?",
    answer:
      "Yes. EMI options are available for selected plans, including the flagship AI Creator & Development Program.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const NAVBAR_SCROLL_GAP = -25;
const WORKSHOP_FORM_URL =
  "https://script.google.com/macros/s/AKfycbzyfDxBi74BYuKnRCvZ6Zrw74cr0WmhtiSXBsW8oSmJGrKogn-PvAqEYd_5Wfpt4Bkqcg/exec";

const courseInterestLabels = {
  "website-ai": "Website Development with AI",
  "app-ai": "App Development with AI",
  "content-ai": "Content Creation with AI",
  flagship: "AI Creator & Development Program",
};

const concernLabels = {
  admission: "Admission",
  inquiry: "Inquiry",
};

const planLabels = {
  starter: "Starter Plan",
  pro: "Pro Plan",
  elite: "Elite Mentorship",
};

const paymentTypeLabels = {
  emi: "EMI",
  full: "Full Payment",
};

const CountUp = ({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 70;
    const timer = window.setInterval(() => {
      frame += 1;
      setCount(Math.round((value * frame) / totalFrames));
      if (frame >= totalFrames) window.clearInterval(timer);
    }, 24);

    return () => window.clearInterval(timer);
  }, [value]);

  return (
    <span>
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
};

const SectionHeading = ({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
}) => (
  <motion.div
    className="mx-auto mb-12 max-w-3xl text-center"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.35 }}
    variants={fadeUp}
    transition={{ duration: 0.55 }}
  >
    <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-amber-300/10 px-4 py-2 text-sm font-semibold text-amber-200">
      <Sparkles size={16} />
      {eyebrow}
    </span>
    <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
      {title}
    </h2>
    <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
      {description}
    </p>
  </motion.div>
);

const XIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2H21l-6.56 7.5L22 22h-6.828l-5.35-6.98L3.8 22H1l7.03-8.03L2 2h6.92l4.84 6.36L18.244 2zm-1.2 18h1.9L7.06 4h-2l12 16z" />
  </svg>
);

const DMCAcademy = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showGoTop, setShowGoTop] = useState(false);
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [workshopForm, setWorkshopForm] = useState({
    name: "",
    phone: "",
    courseInterest: "website-ai",
    plan: "starter",
    paymentType: "emi",
    concern: "admission",
  });
  const [formStatus, setFormStatus] = useState<"idle" | "success" | "error">(
    "idle",
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previousTitle = document.title;
    const description =
      "Join Dynamic Media Craft Academy to learn AI-powered website development, app development, and content creation through practical online and offline batches.";
    const existingDescription = document.querySelector(
      'meta[name="description"]',
    );
    const previousDescription = existingDescription?.getAttribute("content");
    const metaDescription =
      existingDescription ?? document.createElement("meta");

    document.title =
      "Dynamic Media Craft Academy | AI Coding, App Development & Content Creation Courses";
    metaDescription.setAttribute("name", "description");
    metaDescription.setAttribute("content", description);

    if (!existingDescription) {
      document.head.appendChild(metaDescription);
    }

    const updateScrollPadding = () => {
      const navHeight = navRef.current?.getBoundingClientRect().height ?? 96;
      document.documentElement.style.scrollPaddingTop = `${
        navHeight + NAVBAR_SCROLL_GAP
      }px`;
    };

    document.documentElement.style.scrollBehavior = "smooth";
    updateScrollPadding();

    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      setShowGoTop(window.scrollY > 520);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateScrollPadding);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateScrollPadding);
      document.documentElement.style.scrollBehavior = "";
      document.documentElement.style.scrollPaddingTop = "";
      document.title = previousTitle;

      if (existingDescription && previousDescription) {
        existingDescription.setAttribute("content", previousDescription);
      } else if (!existingDescription) {
        metaDescription.remove();
      }
    };
  }, []);

  const pricingRows = useMemo(
    () =>
      courses.flatMap((course) =>
        course.plans.map((plan) => ({
          course: course.title,
          features: course.features.slice(0, 4).join(", "),
          ...plan,
        })),
      ),
    [],
  );

  const scrollToSection = (href: string, delay = 0) => {
    const scroll = () => {
      const target = document.querySelector(href);
      if (!target) return;

      const navHeight = navRef.current?.getBoundingClientRect().height ?? 96;
      const offset = navHeight + NAVBAR_SCROLL_GAP;
      const targetY =
        target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top: Math.max(targetY, 0),
        behavior: "smooth",
      });
    };

    if (delay > 0) {
      window.setTimeout(scroll, delay);
      return;
    }

    scroll();
  };

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    mobile = false,
  ) => {
    event.preventDefault();

    if (mobile) {
      setIsMenuOpen(false);
      scrollToSection(href, 120);
      return;
    }

    scrollToSection(href);
  };

  const scrollToWorkshop = () => {
    scrollToSection("#workshop");
  };

  const handleWorkshopSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFormStatus("idle");

    const payload = new URLSearchParams({
      name: workshopForm.name.trim(),
      phone: workshopForm.phone.trim(),
      courseInterest:
        courseInterestLabels[
          workshopForm.courseInterest as keyof typeof courseInterestLabels
        ],
      courseInterestCode: workshopForm.courseInterest,
      plan: planLabels[workshopForm.plan as keyof typeof planLabels],
      planCode: workshopForm.plan,
      paymentType:
        paymentTypeLabels[
          workshopForm.paymentType as keyof typeof paymentTypeLabels
        ],
      paymentTypeCode: workshopForm.paymentType,
      concern:
        concernLabels[workshopForm.concern as keyof typeof concernLabels],
      concernCode: workshopForm.concern,
      source: "DMC Academy workshop form",
      submittedAt: new Date().toISOString(),
      pageUrl: window.location.href,
    });

    try {
      await fetch(WORKSHOP_FORM_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
        body: payload,
      });

      setFormStatus("success");
      setWorkshopForm({
        name: "",
        phone: "",
        courseInterest: "website-ai",
        plan: "starter",
        paymentType: "emi",
        concern: "admission",
      });
    } catch {
      setFormStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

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
    <main className="min-h-screen overflow-hidden bg-[#07040f] text-foreground">
      <style>{`
        .academy-nav-shell {
          position: relative;
        }

        .academy-nav-shell::before {
          content: "";
          position: absolute;
          inset: -1px;
          z-index: -1;
          border-radius: 1rem;
          background: linear-gradient(135deg, rgb(245 158 11 / 0.42), transparent 34%, rgb(236 72 153 / 0.34), rgb(139 92 246 / 0.28));
          opacity: 0.8;
        }

        .academy-gradient-text {
          background: linear-gradient(135deg, #fbbf24 0%, #fb7185 38%, #c084fc 72%, #60a5fa 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .academy-gradient-bg {
          background: linear-gradient(135deg, #f59e0b 0%, #ec4899 42%, #7c3aed 100%);
        }

        .academy-glow {
          box-shadow: 0 0 34px -8px rgb(236 72 153 / 0.58), 0 0 18px -10px rgb(245 158 11 / 0.45);
        }

        .academy-grid {
          background-image:
            linear-gradient(rgb(245 158 11 / 0.14) 1px, transparent 1px),
            linear-gradient(90deg, rgb(236 72 153 / 0.12) 1px, transparent 1px);
          background-size: 64px 64px;
          animation: academyGridDrift 20s linear infinite;
        }

        .academy-underline {
          transform-origin: left;
          animation: academyUnderline 1.2s ease-out 0.9s both;
        }

        .academy-scan {
          animation: academyScan 5s ease-in-out infinite;
        }

        .academy-float-card {
          animation: academyFloat 6.5s ease-in-out infinite;
          transition: translate 300ms ease, border-color 300ms ease, box-shadow 300ms ease;
        }

        .academy-float-card:hover {
          translate: 0 -6px;
          border-color: rgb(251 191 36 / 0.38);
          box-shadow: 0 18px 48px -30px rgb(236 72 153 / 0.7);
        }

        .academy-progress {
          animation: academyProgress 3.8s ease-in-out infinite;
          transform-origin: left;
        }

        .academy-link-shine {
          animation: academyLinkShine 2.8s ease-in-out infinite;
        }

        .academy-orbit {
          animation: academyOrbit 18s linear infinite;
        }

        .academy-orbit-reverse {
          animation: academyOrbit 24s linear infinite reverse;
        }

        .academy-breathe {
          animation: academyBreathe 4.8s ease-in-out infinite;
        }

        .academy-marquee {
          animation: academyMarquee 18s linear infinite;
        }

        @keyframes academyGridDrift {
          from { background-position: 0 0; }
          to { background-position: 64px 64px; }
        }

        @keyframes academyUnderline {
          from { transform: scaleX(0); opacity: 0; }
          to { transform: scaleX(1); opacity: 1; }
        }

        @keyframes academyScan {
          0%, 100% { transform: translateY(-120%); opacity: 0; }
          35%, 62% { opacity: 1; }
          72% { transform: translateY(520%); opacity: 0; }
        }

        @keyframes academyFloat {
          0%, 100% { translate: 0 0; }
          50% { translate: 0 -10px; }
        }

        @keyframes academyProgress {
          0%, 100% { transform: scaleX(0.7); }
          50% { transform: scaleX(0.94); }
        }

        @keyframes academyLinkShine {
          0% { transform: translateX(-150%) rotate(12deg); }
          55%, 100% { transform: translateX(720%) rotate(12deg); }
        }

        @keyframes academyOrbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes academyBreathe {
          0%, 100% { transform: scale(0.98); opacity: 0.74; }
          50% { transform: scale(1.04); opacity: 1; }
        }

        @keyframes academyMarquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
      <nav className="fixed left-0 right-0 top-0 z-50 px-4 pt-4">
        <div
          ref={navRef}
          className={`academy-nav-shell animate-fade-up mx-auto max-w-7xl rounded-2xl border px-4 transition-all duration-300 ${
            scrolled
              ? "border-border bg-background/85 py-3 shadow-2xl shadow-black/30 backdrop-blur-2xl"
              : "border-white/10 bg-card/35 py-4 backdrop-blur-xl"
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <a
              href="#top"
              className="group flex min-w-0 items-center gap-3"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Dynamic Media Craft Academy home"
            >
              <span className="academy-float-card relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-300/20 bg-background/80">
                <span className="academy-gradient-bg absolute inset-0 rounded-xl opacity-25 blur-md transition-opacity group-hover:opacity-45" />
                <img
                  src="/logo.png"
                  alt=""
                  className="relative h-8 w-8 rounded object-contain"
                />
              </span>
              <span className="min-w-0">
                <span className="academy-gradient-text block truncate font-heading text-base font-bold sm:text-lg">
                  DMC Academy
                </span>
                <span className="hidden text-xs text-muted-foreground sm:block">
                  AI-powered learning institute
                </span>
              </span>
            </a>

            <div className="hidden items-center gap-2 rounded-2xl border border-border bg-background/45 p-1 lg:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => handleNavClick(event, link.href)}
                  className="group relative overflow-hidden rounded-xl px-4 py-2 text-sm font-medium text-muted-foreground transition hover:bg-card hover:text-foreground"
                >
                  <span className="academy-link-shine absolute inset-y-0 -left-8 w-8 rotate-12 bg-amber-100/30 opacity-0 blur-sm transition group-hover:opacity-100" />
                  {link.label}
                </a>
              ))}
            </div>

            <div className="hidden items-center gap-3 md:flex">
              <Button
                asChild
                variant="outline"
                className="border-amber-300/25 bg-card/40 text-foreground hover:bg-amber-300/10 hover:text-amber-100"
              >
                <a
                  href="#workshop"
                  onClick={(event) => handleNavClick(event, "#workshop")}
                >
                  Free Demo
                </a>
              </Button>
              <Button
                asChild
                className="academy-gradient-bg academy-glow font-semibold text-white hover:opacity-95"
              >
                <a
                  className="group"
                  href="#pricing"
                  onClick={(event) => handleNavClick(event, "#pricing")}
                >
                  Enroll Now
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </Button>
            </div>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background/70 text-foreground transition hover:bg-card md:hidden"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="mt-4 border-t border-border pt-4 md:hidden">
              <div className="grid gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(event) => handleNavClick(event, link.href, true)}
                    className="group relative flex items-center justify-between overflow-hidden rounded-xl border border-border bg-background/45 px-4 py-3 text-sm font-medium text-muted-foreground transition hover:bg-card hover:text-foreground"
                  >
                    <span className="academy-link-shine absolute inset-y-0 -left-8 w-8 rotate-12 bg-amber-100/30 opacity-0 blur-sm transition group-hover:opacity-100" />
                    {link.label}
                    <ChevronRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </a>
                ))}
              </div>
              <Button
                asChild
                className="academy-gradient-bg mt-4 w-full font-semibold text-white"
              >
                <a
                  className="group"
                  href="#pricing"
                  onClick={(event) => handleNavClick(event, "#pricing", true)}
                >
                  Enroll Now
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </Button>
            </div>
          )}
        </div>
      </nav>

      <section
        id="top"
        className="relative min-h-screen overflow-hidden pt-32"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setMouse({ x: 0.5, y: 0.5 })}
        style={heroStyle}
      >
        <div className="academy-grid absolute inset-0 opacity-25" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_var(--mouse-x)_var(--mouse-y),rgb(251_191_36/0.18),transparent_30rem)]" />
        <div className="absolute left-1/2 top-20 h-[540px] w-[820px] -translate-x-1/2 rounded-full bg-fuchsia-500/15 blur-3xl" />
        <div className="absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-amber-400/15 blur-3xl" />
        <div className="absolute -right-32 top-44 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="grid min-h-[calc(100vh-8rem)] items-center gap-8 lg:grid-cols-[0.72fr_1.2fr_0.78fr]">
            <motion.aside
              className="order-2 grid gap-4 lg:order-1"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.25 }}
            >
              <div className="academy-float-card rounded-[1.75rem] border border-amber-300/20 bg-[#12091e]/70 p-5 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.24em] text-amber-200">
                  Next Batch
                </p>
                <div className="mt-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-heading text-4xl font-bold">Live</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Offline + Online cohorts
                    </p>
                  </div>
                  <span className="rounded-full border border-fuchsia-300/25 bg-fuchsia-400/10 px-3 py-1 text-xs font-bold text-fuchsia-200">
                    Seats Open
                  </span>
                </div>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-background">
                  <span className="academy-progress academy-gradient-bg block h-full rounded-full" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: "3", label: "Skill tracks" },
                  { value: "6", label: "Career steps" },
                  { value: "4x", label: "EMI option" },
                  { value: "1:1", label: "Mentor review" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur"
                  >
                    <p className="academy-gradient-text font-heading text-2xl font-bold">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.aside>

            <div className="order-1 text-center lg:order-2">
              <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-semibold text-amber-200">
                <GraduationCap size={17} />
                Dynamic Media Craft Academy
              </span>
              <h1 className="animate-fade-up-delay-1 mx-auto mt-7 max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                Your AI Skill Campus for{" "}
                <span className="relative inline-block">
                  <span className="academy-gradient-text">Builders</span>
                  <span className="academy-underline academy-gradient-bg absolute -bottom-2 left-0 h-px w-full" />
                </span>
                , Creators & Freelancers
              </h1>
              <p className="animate-fade-up-delay-2 mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
                Learn websites, apps, and content creation with AI through live
                classes, guided projects, and portfolio-first mentorship.
              </p>

              <div className="animate-fade-up-delay-3 mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="academy-gradient-bg academy-glow h-14 rounded-2xl px-7 text-base font-bold text-white hover:opacity-95"
                >
                  <a
                    href="#pricing"
                    onClick={(event) => handleNavClick(event, "#pricing")}
                  >
                    Enroll Now
                    <ArrowRight size={18} />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-14 rounded-2xl border-amber-300/30 bg-[#12091e]/55 px-7 text-base font-bold text-foreground hover:bg-amber-300/10 hover:text-amber-100"
                >
                  <a
                    href="#workshop"
                    onClick={(event) => handleNavClick(event, "#workshop")}
                  >
                    <PlayCircle size={18} />
                    Book Free Demo Class
                  </a>
                </Button>
              </div>

              <div className="relative mx-auto mt-12 aspect-square max-w-[420px]">
                <div className="academy-breathe absolute inset-10 rounded-full bg-gradient-to-br from-amber-300/20 via-fuchsia-400/15 to-violet-500/20 blur-2xl" />
                <div className="absolute inset-0 rounded-full border border-amber-300/10" />
                <div className="academy-orbit absolute inset-6 rounded-full border border-dashed border-fuchsia-300/20" />
                <div className="academy-orbit-reverse absolute inset-16 rounded-full border border-dashed border-amber-300/20" />
                <div className="absolute inset-24 flex flex-col items-center justify-center rounded-full border border-amber-300/25 bg-[#12091e]/80 p-8 shadow-2xl shadow-fuchsia-500/10 backdrop-blur-xl">
                  <BrainCircuit className="h-11 w-11 text-amber-200" />
                  <p className="mt-4 text-xs uppercase tracking-[0.28em] text-muted-foreground">
                    AI Campus
                  </p>
                  <p className="mt-2 font-heading text-2xl font-bold">
                    Learn. Build. Launch.
                  </p>
                </div>

                {[
                  {
                    icon: Code2,
                    label: "Websites",
                    className: "left-0 top-10",
                  },
                  {
                    icon: MonitorSmartphone,
                    label: "Apps",
                    className: "right-0 top-28",
                  },
                  {
                    icon: Video,
                    label: "Content",
                    className: "bottom-8 left-12",
                  },
                  {
                    icon: BriefcaseBusiness,
                    label: "Freelance",
                    className: "bottom-16 right-6",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    className={`academy-float-card absolute ${item.className} hidden min-w-28 rounded-2xl border border-amber-300/20 bg-background/70 p-3 text-left backdrop-blur md:block`}
                    style={{ animationDelay: `${index * 0.22}s` }}
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                      duration: 4 + index * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <item.icon className="h-5 w-5 text-amber-200" />
                    <p className="mt-2 text-sm font-bold">{item.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.aside
              className="order-3 grid gap-4"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.35 }}
            >
              <div className="rounded-[1.75rem] border border-fuchsia-300/20 bg-[#12091e]/70 p-5 backdrop-blur-xl">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-bold">Learning Path</p>
                  <Sparkles className="h-5 w-5 text-fuchsia-200" />
                </div>
                <div className="grid gap-3">
                  {["AI tools", "Project labs", "Portfolio", "Career push"].map(
                    (step, index) => (
                      <div key={step} className="flex items-center gap-3">
                        <span className="academy-gradient-bg flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold text-white">
                          {index + 1}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {step}
                        </span>
                      </div>
                    ),
                  )}
                </div>
              </div>

              <div className="overflow-hidden rounded-[1.75rem] border border-amber-300/20 bg-[#12091e]/70 p-5 backdrop-blur-xl">
                <p className="mb-4 text-sm font-bold">Campus Features</p>
                <div className="flex w-[200%] gap-3 academy-marquee">
                  {[...heroFeatures, ...heroFeatures].map((feature, index) => (
                    <span
                      key={`${feature}-${index}`}
                      className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-muted-foreground"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-amber-300/20 bg-amber-300/10 p-5 backdrop-blur-xl">
                <div className="flex items-start gap-3">
                  <Trophy className="mt-1 h-6 w-6 text-amber-200" />
                  <div>
                    <p className="font-bold">Portfolio-first learning</p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Every student builds visible work before completing the
                      program.
                    </p>
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      <section className="relative border-y border-amber-300/10 bg-[#10071b]/70 py-16">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { value: 800, suffix: "+", label: "student growth goal" },
            { value: 120, suffix: "+", label: "projects completed" },
            { value: 3, suffix: "x", label: "practical learning paths" },
            { value: 24, suffix: "/7", label: "community support" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-background/55 p-6 text-center backdrop-blur"
            >
              <p className="academy-gradient-text font-heading text-4xl font-bold">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Trust & Social Proof"
            title={
              <>
                A practical academy for{" "}
                <span className="academy-gradient-text">
                  modern student builders
                </span>
              </>
            }
            description="Learn in a community-driven environment where every skill is connected to projects, portfolios, and real opportunities."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {trustCards.map((card, index) => (
              <motion.div
                key={card.title}
                className="group rounded-2xl border border-amber-300/10 bg-[#12091e]/55 p-6 backdrop-blur transition hover:-translate-y-1 hover:border-amber-300/35"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={fadeUp}
                transition={{ delay: index * 0.05, duration: 0.45 }}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-300/10 text-amber-200 transition group-hover:bg-amber-300/20">
                  <card.icon size={24} />
                </div>
                <h3 className="text-xl font-bold">{card.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {card.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="courses" className="relative px-4 py-20 sm:px-6 lg:px-8">
        <div className="absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_50%_0%,rgb(236_72_153/0.18),transparent_62%)]" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Courses"
            title={
              <>
                Choose a{" "}
                <span className="academy-gradient-text">skill track</span> and
                start building immediately
              </>
            }
            description="Premium course cards with clear plans, timelines, and project-first outcomes for students and aspiring freelancers."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {courses.map((course, index) => (
              <motion.article
                key={course.title}
                className="relative overflow-hidden rounded-3xl border border-border bg-card/55 p-6 backdrop-blur-xl"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                whileHover={{ y: -8 }}
              >
                <div
                  className={`absolute inset-x-0 top-0 h-44 bg-gradient-to-br ${course.color} blur-2xl`}
                />
                <div className="relative">
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-300/30 bg-background/60 text-amber-200">
                      <course.icon size={28} />
                    </div>
                    <span className="rounded-full border border-fuchsia-300/25 bg-fuchsia-400/10 px-3 py-1 text-xs font-bold text-fuchsia-200">
                      Offline + Online
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold">{course.title}</h3>
                  <p className="mt-3 min-h-[72px] text-sm leading-6 text-muted-foreground">
                    {course.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {course.features.map((feature) => (
                      <span
                        key={feature}
                        className="rounded-full border border-border bg-background/55 px-3 py-1 text-xs text-muted-foreground"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7 grid gap-3">
                    {course.plans.map((plan) => (
                      <div
                        key={plan.name}
                        className={`relative rounded-2xl border p-4 ${
                          plan.popular
                            ? "border-amber-300/50 bg-amber-300/10"
                            : "border-border bg-background/55"
                        }`}
                      >
                        {plan.popular && (
                          <span className="academy-gradient-bg absolute right-4 top-4 rounded-full px-3 py-1 text-[11px] font-bold text-white">
                            Most Popular
                          </span>
                        )}
                        <p className="text-sm font-semibold text-muted-foreground">
                          {plan.name}
                        </p>
                        <div className="mt-2 flex items-end justify-between gap-3">
                          <p className="font-heading text-3xl font-bold">
                            {plan.price}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {plan.timeline}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button
                    className="academy-gradient-bg mt-6 w-full rounded-xl font-bold text-white hover:opacity-95"
                    onClick={scrollToWorkshop}
                  >
                    Request Batch Details
                    <Send size={16} />
                  </Button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="program" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-3xl border border-amber-300/30 bg-[#12091e]/70 p-6 shadow-2xl shadow-fuchsia-500/10 backdrop-blur-xl md:p-10 lg:p-14">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-purple-500/25 blur-3xl" />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_0.78fr]">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                transition={{ duration: 0.55 }}
              >
                <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-fuchsia-300/25 bg-fuchsia-400/10 px-4 py-2 text-sm font-bold text-fuchsia-200">
                  <BadgeCheck size={17} />
                  Flagship Program
                </span>
                <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
                  AI Creator & Development Program
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
                  Master AI tools, coding, app development, and content creation
                  in one complete career-focused program.
                </p>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {[
                    "All 3 courses",
                    "Mentorship",
                    "Portfolio Building",
                    "Career Guidance",
                    "Real Projects",
                    "Community Access",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-xl border border-border bg-background/45 px-4 py-3"
                    >
                      <Check className="h-5 w-5 text-amber-200" />
                      <span className="text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                className="academy-glow rounded-3xl border border-amber-300/40 bg-background/65 p-6"
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55 }}
              >
                <p className="text-sm font-semibold text-muted-foreground">
                  Launch Price
                </p>
                <p className="academy-gradient-text mt-2 font-heading text-5xl font-bold">
                  ₹14,999
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Original Price:{" "}
                  <span className="text-lg font-semibold line-through">
                    ₹24,999
                  </span>
                </p>
                <div className="mt-6 rounded-2xl border border-fuchsia-300/25 bg-fuchsia-400/10 p-5">
                  <p className="text-sm font-semibold text-fuchsia-200">
                    Easy EMI
                  </p>
                  <p className="mt-1 font-heading text-3xl font-bold">
                    ₹3,750 × 4
                  </p>
                </div>
                <Button
                  asChild
                  size="lg"
                  className="academy-gradient-bg mt-6 h-14 w-full rounded-xl font-bold text-white hover:opacity-95"
                >
                  <a href="#workshop">
                    Apply for Flagship Batch
                    <ArrowRight size={18} />
                  </a>
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Why Choose Us"
            title={
              <>
                Built for students who want{" "}
                <span className="academy-gradient-text">
                  future-ready skills
                </span>
              </>
            }
            description="A premium learning experience with the structure beginners need and the ambition modern builders expect."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map((item, index) => (
              <motion.div
                key={item.title}
                className="rounded-2xl border border-amber-300/10 bg-[#12091e]/55 p-5 backdrop-blur transition hover:border-amber-300/40 hover:bg-card/70"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={fadeUp}
                transition={{ delay: index * 0.04, duration: 0.4 }}
              >
                <item.icon className="mb-5 h-8 w-8 text-amber-200" />
                <h3 className="font-bold">{item.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-amber-300/10 bg-[#10071b]/70 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Student Journey"
            title={
              <>
                From first class to{" "}
                <span className="academy-gradient-text">first portfolio</span>
              </>
            }
            description="A clear roadmap that helps students move from curiosity to skill, confidence, and opportunities."
          />
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
            {journey.map((step, index) => (
              <motion.div
                key={step}
                className="relative rounded-2xl border border-border bg-background/60 p-5 backdrop-blur"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.08, duration: 0.42 }}
              >
                <span className="academy-gradient-bg mb-6 flex h-10 w-10 items-center justify-center rounded-xl font-heading font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="font-bold">{step}</h3>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">
                  Guided milestone with practical tasks and mentor feedback.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Testimonials"
            title={
              <>
                Students want{" "}
                <span className="academy-gradient-text">
                  skills they can show
                </span>
              </>
            }
            description="Realistic outcomes from students learning practical AI, development, and creator workflows."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {testimonials.map((student, index) => (
              <motion.div
                key={student.name}
                className="relative overflow-hidden rounded-3xl border border-amber-300/10 bg-[#12091e]/60 p-6 backdrop-blur-xl transition hover:border-amber-300/30"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={fadeUp}
                transition={{ delay: index * 0.08, duration: 0.45 }}
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-fuchsia-500/10 blur-2xl" />
                <div className="relative mb-5 flex items-start gap-4">
                  <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-amber-300/20 bg-gradient-to-br from-amber-300/20 via-fuchsia-400/15 to-violet-500/20 font-heading text-lg font-bold text-white">
                    <span className="absolute inset-x-0 bottom-0 h-1/2 bg-black/10" />
                    <span className="relative">
                      {student.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold">{student.name}</h3>
                      <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-2.5 py-1 text-[11px] font-semibold text-amber-200">
                        Verified learner
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {student.role}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {student.city}
                    </p>
                  </div>
                </div>
                <div className="relative mb-5 grid gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      Course
                    </p>
                    <p className="mt-1 text-sm font-semibold text-foreground">
                      {student.course}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      Project outcome
                    </p>
                    <p className="mt-1 text-sm text-amber-100">
                      {student.outcome}
                    </p>
                  </div>
                </div>
                <div className="relative mb-4 flex items-center justify-between gap-4">
                  <div className="flex gap-1 text-yellow-300">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star key={starIndex} size={17} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    Practical batch feedback
                  </span>
                </div>
                <p className="relative text-sm leading-7 text-muted-foreground">
                  "{student.feedback}"
                </p>
                <p className="hidden">“{student.feedback}”</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Pricing"
            title={
              <>
                Transparent plans for every{" "}
                <span className="academy-gradient-text">learning goal</span>
              </>
            }
            description="Compare course plans, timelines, features, EMI options, and choose the path that fits your ambition."
          />
          <div className="overflow-hidden rounded-3xl border border-border bg-card/50 backdrop-blur-xl">
            <div className="grid grid-cols-1 divide-y divide-border lg:hidden">
              {pricingRows.map((row) => (
                <div key={`${row.course}-${row.name}`} className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {row.course}
                      </p>
                      <h3 className="mt-1 text-xl font-bold">{row.name}</h3>
                    </div>
                    {row.popular && (
                      <span className="academy-gradient-bg rounded-full px-3 py-1 text-xs font-bold text-white">
                        Best Seller
                      </span>
                    )}
                  </div>
                  <p className="mt-4 font-heading text-3xl font-bold">
                    {row.price}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {row.timeline} · EMI available
                  </p>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {row.features}
                  </p>
                  <Button
                    asChild
                    className="academy-gradient-bg mt-5 w-full rounded-xl font-bold text-white"
                  >
                    <a href="#workshop">Enroll Now</a>
                  </Button>
                </div>
              ))}
            </div>

            <div className="hidden lg:block">
              <div className="grid grid-cols-[1.25fr_0.85fr_0.85fr_1.35fr_0.8fr_0.7fr] border-b border-border bg-background/55 px-6 py-4 text-sm font-bold text-muted-foreground">
                <span>Course</span>
                <span>Plan</span>
                <span>Timeline</span>
                <span>Features</span>
                <span>EMI</span>
                <span>Action</span>
              </div>
              {pricingRows.map((row) => (
                <div
                  key={`${row.course}-${row.name}`}
                  className={`grid grid-cols-[1.25fr_0.85fr_0.85fr_1.35fr_0.8fr_0.7fr] items-center gap-4 border-b border-border px-6 py-5 last:border-b-0 ${
                    row.popular ? "bg-amber-300/10" : "bg-transparent"
                  }`}
                >
                  <span className="font-semibold">{row.course}</span>
                  <span>
                    {row.name}
                    {row.popular && (
                      <span className="academy-gradient-bg ml-2 rounded-full px-2 py-1 text-[10px] font-bold text-white">
                        Best-selling
                      </span>
                    )}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {row.timeline}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {row.features}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    Available
                  </span>
                  <Button
                    asChild
                    size="sm"
                    className="academy-gradient-bg rounded-xl font-bold text-white"
                  >
                    <a href="#workshop">Enroll</a>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="workshop" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            className="rounded-3xl border border-amber-300/30 bg-[#12091e]/60 p-6 backdrop-blur-xl md:p-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.55 }}
          >
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-fuchsia-300/25 bg-fuchsia-400/10 px-4 py-2 text-sm font-bold text-fuchsia-200">
              <CalendarClock size={17} />
              Free Student Workshop
            </span>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Free AI Workshop for Students
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Learn how AI can help you build websites, apps, and content
              faster.
            </p>
            <div className="mt-8 grid gap-4">
              {[
                "Discover AI tools for coding and content",
                "Understand course roadmap and project outcomes",
                "Ask questions before joining a paid batch",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-amber-200" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.form
            className="rounded-3xl border border-border bg-background/70 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl md:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            onSubmit={handleWorkshopSubmit}
          >
            <h3 className="text-2xl font-bold">Reserve your free seat</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Share your details and our team will confirm the next demo batch.
            </p>
            <div className="mt-6 grid gap-4">
              <label className="grid gap-2">
                <span className="text-sm font-medium">Name</span>
                <Input
                  required
                  value={workshopForm.name}
                  onChange={(event) =>
                    setWorkshopForm((form) => ({
                      ...form,
                      name: event.target.value,
                    }))
                  }
                  placeholder="Enter your full name"
                  className="h-12 border-border bg-card/60"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-medium">Phone Number</span>
                <Input
                  required
                  type="tel"
                  value={workshopForm.phone}
                  onChange={(event) =>
                    setWorkshopForm((form) => ({
                      ...form,
                      phone: event.target.value,
                    }))
                  }
                  placeholder="+91 98765 43210"
                  className="h-12 border-border bg-card/60"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-medium">Course Interest</span>
                <Select
                  value={workshopForm.courseInterest}
                  onValueChange={(value) =>
                    setWorkshopForm((form) => ({
                      ...form,
                      courseInterest: value,
                    }))
                  }
                >
                  <SelectTrigger className="h-12 rounded-xl border-border bg-card/60 px-4 text-foreground shadow-inner shadow-black/10 focus:ring-amber-300/60 focus:ring-offset-0">
                    <SelectValue placeholder="Choose your course interest" />
                  </SelectTrigger>
                  <SelectContent
                    position="popper"
                    className="z-[80] rounded-xl border-amber-300/20 bg-background/95 p-2 text-foreground shadow-2xl shadow-fuchsia-500/10 backdrop-blur-xl"
                  >
                    <SelectItem
                      value="website-ai"
                      className="rounded-lg py-3 pl-9 pr-3 focus:bg-amber-300/15 focus:text-foreground"
                    >
                      Website Development with AI
                    </SelectItem>
                    <SelectItem
                      value="app-ai"
                      className="rounded-lg py-3 pl-9 pr-3 focus:bg-amber-300/15 focus:text-foreground"
                    >
                      App Development with AI
                    </SelectItem>
                    <SelectItem
                      value="content-ai"
                      className="rounded-lg py-3 pl-9 pr-3 focus:bg-amber-300/15 focus:text-foreground"
                    >
                      Content Creation with AI
                    </SelectItem>
                    <SelectItem
                      value="flagship"
                      className="rounded-lg py-3 pl-9 pr-3 focus:bg-amber-300/15 focus:text-foreground"
                    >
                      AI Creator & Development Program
                    </SelectItem>
                  </SelectContent>
                </Select>
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-medium">Preferred Plan</span>
                <Select
                  value={workshopForm.plan}
                  onValueChange={(value) =>
                    setWorkshopForm((form) => ({
                      ...form,
                      plan: value,
                    }))
                  }
                >
                  <SelectTrigger className="h-12 rounded-xl border-border bg-card/60 px-4 text-foreground shadow-inner shadow-black/10 focus:ring-amber-300/60 focus:ring-offset-0">
                    <SelectValue placeholder="Choose a plan" />
                  </SelectTrigger>
                  <SelectContent
                    position="popper"
                    className="z-[80] rounded-xl border-amber-300/20 bg-background/95 p-2 text-foreground shadow-2xl shadow-fuchsia-500/10 backdrop-blur-xl"
                  >
                    <SelectItem
                      value="starter"
                      className="rounded-lg py-3 pl-9 pr-3 focus:bg-amber-300/15 focus:text-foreground"
                    >
                      Starter Plan
                    </SelectItem>
                    <SelectItem
                      value="pro"
                      className="rounded-lg py-3 pl-9 pr-3 focus:bg-amber-300/15 focus:text-foreground"
                    >
                      Pro Plan
                    </SelectItem>
                    <SelectItem
                      value="elite"
                      className="rounded-lg py-3 pl-9 pr-3 focus:bg-amber-300/15 focus:text-foreground"
                    >
                      Elite Mentorship
                    </SelectItem>
                  </SelectContent>
                </Select>
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-medium">Payment Type</span>
                <Select
                  value={workshopForm.paymentType}
                  onValueChange={(value) =>
                    setWorkshopForm((form) => ({
                      ...form,
                      paymentType: value,
                    }))
                  }
                >
                  <SelectTrigger className="h-12 rounded-xl border-border bg-card/60 px-4 text-foreground shadow-inner shadow-black/10 focus:ring-amber-300/60 focus:ring-offset-0">
                    <SelectValue placeholder="Choose payment option" />
                  </SelectTrigger>
                  <SelectContent
                    position="popper"
                    className="z-[80] rounded-xl border-amber-300/20 bg-background/95 p-2 text-foreground shadow-2xl shadow-fuchsia-500/10 backdrop-blur-xl"
                  >
                    <SelectItem
                      value="emi"
                      className="rounded-lg py-3 pl-9 pr-3 focus:bg-amber-300/15 focus:text-foreground"
                    >
                      EMI
                    </SelectItem>
                    <SelectItem
                      value="full"
                      className="rounded-lg py-3 pl-9 pr-3 focus:bg-amber-300/15 focus:text-foreground"
                    >
                      Full Payment
                    </SelectItem>
                  </SelectContent>
                </Select>
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-medium">Concern</span>
                <Select
                  value={workshopForm.concern}
                  onValueChange={(value) =>
                    setWorkshopForm((form) => ({
                      ...form,
                      concern: value,
                    }))
                  }
                >
                  <SelectTrigger className="h-12 rounded-xl border-border bg-card/60 px-4 text-foreground shadow-inner shadow-black/10 focus:ring-amber-300/60 focus:ring-offset-0">
                    <SelectValue placeholder="Select your concern" />
                  </SelectTrigger>
                  <SelectContent
                    position="popper"
                    className="z-[80] rounded-xl border-amber-300/20 bg-background/95 p-2 text-foreground shadow-2xl shadow-fuchsia-500/10 backdrop-blur-xl"
                  >
                    <SelectItem
                      value="admission"
                      className="rounded-lg py-3 pl-9 pr-3 focus:bg-amber-300/15 focus:text-foreground"
                    >
                      Admission
                    </SelectItem>
                    <SelectItem
                      value="inquiry"
                      className="rounded-lg py-3 pl-9 pr-3 focus:bg-amber-300/15 focus:text-foreground"
                    >
                      Inquiry
                    </SelectItem>
                  </SelectContent>
                </Select>
              </label>
            </div>
            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="academy-gradient-bg academy-glow mt-6 h-14 w-full rounded-xl text-base font-bold text-white hover:opacity-95"
            >
              {isSubmitting ? "Sending..." : "Reserve Your Seat"}
              <ArrowRight size={18} />
            </Button>
            {formStatus === "success" && (
              <p className="mt-4 rounded-xl border border-amber-300/25 bg-amber-300/10 px-4 py-3 text-sm font-medium text-amber-200">
                Your details were submitted. Our team will contact you shortly.
              </p>
            )}
            {formStatus === "error" && (
              <p className="mt-4 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
                Submission failed. Please check your connection and try again.
              </p>
            )}
          </motion.form>
        </div>
      </section>

      <section id="faq" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                Common questions before{" "}
                <span className="academy-gradient-text">enrollment</span>
              </>
            }
            description="Quick answers about batches, certificates, projects, beginner support, and payment options."
          />
          <Accordion type="single" collapsible className="grid gap-4">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.question}
                value={faq.question}
                className="rounded-2xl border border-border bg-card/45 px-5 backdrop-blur"
              >
                <AccordionTrigger className="text-left font-heading text-lg font-bold hover:text-amber-200 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="leading-7 text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="relative px-4 py-20 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgb(245_158_11/0.16),transparent_62%)]" />
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-amber-300/30 bg-[#12091e]/70 p-8 text-center backdrop-blur-xl md:p-14">
          <div className="absolute -left-24 top-0 h-64 w-64 rounded-full bg-amber-400/20 blur-3xl" />
          <div className="absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-purple-500/25 blur-3xl" />
          <div className="relative">
            <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
              Start Building Your Future with AI Today
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">
              Join a practical academy built for students, creators,
              freelancers, and young developers ready for the modern digital
              economy.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="academy-gradient-bg academy-glow h-14 rounded-xl px-7 font-bold text-white"
              >
                <a href="#pricing">
                  Enroll Now
                  <ArrowRight size={18} />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-14 rounded-xl border-amber-300/30 bg-background/45 px-7 font-bold text-foreground hover:bg-amber-300/10 hover:text-amber-100"
              >
                <a href="#workshop">Join Free Workshop</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative overflow-hidden border-t border-amber-300/10 bg-[#05020b] px-4 py-16 sm:px-6 lg:px-8">
        <div className="academy-grid absolute inset-0 opacity-10" />
        <div className="absolute left-1/2 top-0 h-72 w-[720px] -translate-x-1/2 rounded-full bg-fuchsia-500/15 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative overflow-hidden rounded-[2rem] border border-amber-300/20 bg-[#12091e]/75 p-6 backdrop-blur-xl md:p-8">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-amber-300/10 blur-3xl" />
              <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-300/25 bg-fuchsia-400/10 px-4 py-2 text-sm font-bold text-fuchsia-200">
                <GraduationCap size={16} />
                Admission Desk
              </span>
              <h2 className="mt-6 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
                Ready to enter the{" "}
                <span className="academy-gradient-text">AI skill campus?</span>
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                Talk to our academy team, choose your learning path, and reserve
                a seat for the next online or offline practical batch.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#workshop"
                  className="academy-gradient-bg academy-glow inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5"
                >
                  Reserve Free Workshop
                  <ArrowRight size={17} />
                </a>
                <a
                  href="https://wa.me/918292857826"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-amber-300/25 bg-amber-300/10 px-5 py-4 text-sm font-bold text-amber-100 transition hover:bg-amber-300/15"
                >
                  <MessageCircle size={17} />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {[
                {
                  icon: Phone,
                  label: "Call admission team",
                  value: "+91 82928 57826",
                  href: "tel:+918292857826",
                },
                {
                  icon: Mail,
                  label: "Email academy desk",
                  value: "dmcacademy@gmail.com",
                  href: "mailto:dmcacademy@gmail.com",
                },
                {
                  icon: MapPin,
                  label: "Learning hub",
                  value: "Muzaffarpur, Bihar",
                  href: "https://maps.google.com/?q=Muzaffarpur,+Bihar",
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur transition hover:border-amber-300/35 hover:bg-amber-300/5"
                >
                  <span className="academy-gradient-bg flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white">
                    <item.icon size={20} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      {item.label}
                    </span>
                    <span className="mt-1 block text-sm font-bold text-foreground transition group-hover:text-amber-100">
                      {item.value}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-[0.9fr_1.1fr_0.85fr]">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 backdrop-blur">
              <Link to="/" className="inline-flex items-center gap-3">
                <span className="academy-gradient-text font-heading text-2xl font-bold">
                  DMC Academy
                </span>
              </Link>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                A modern AI-powered learning institute for students, creators,
                freelancers, and young developers.
              </p>
              <div className="mt-5 flex gap-3">
                {[
                  {
                    icon: Facebook,
                    href: "https://www.facebook.com/dynamicmediacraft",
                  },
                  {
                    icon: Instagram,
                    href: "https://www.instagram.com/dynamicmediacraftofficial/",
                  },
                  { icon: XIcon, href: "https://x.com/dynamic52290" },
                  {
                    icon: Youtube,
                    href: "https://www.youtube.com/@DynamicMediaCraft",
                  },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-background/45 text-muted-foreground transition hover:border-amber-300/50 hover:text-amber-200"
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 backdrop-blur">
              <h3 className="font-bold">Academy pathways</h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {courses.map((course) => (
                  <a
                    key={course.title}
                    href="#courses"
                    className="rounded-2xl border border-amber-300/10 bg-background/35 p-4 text-sm text-muted-foreground transition hover:border-amber-300/35 hover:text-amber-100"
                  >
                    <course.icon className="mb-4 h-6 w-6 text-amber-200" />
                    {course.title}
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-amber-300/20 bg-amber-300/10 p-6 backdrop-blur">
              <h3 className="font-bold">Quick campus links</h3>
              <div className="mt-5 grid gap-3 text-sm text-muted-foreground">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-background/30 px-4 py-3 transition hover:border-amber-300/30 hover:text-amber-100"
                  >
                    {link.label}
                    <ChevronRight size={15} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-muted-foreground backdrop-blur md:flex-row md:items-center md:justify-between">
            <p>© Dynamic Media Craft. All rights reserved.</p>
            <div className="flex flex-wrap gap-5">
              <Link to="/privacy-policy" className="hover:text-amber-200">
                Privacy
              </Link>
              <Link to="/terms-and-conditions" className="hover:text-amber-200">
                Terms
              </Link>
              <Link to="/refund-policy" className="hover:text-amber-200">
                Refund
              </Link>
            </div>
          </div>
        </div>
      </footer>

      <footer className="hidden">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <span className="academy-gradient-text font-heading text-2xl font-bold">
                DMC Academy
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">
              A modern AI-powered learning institute for website development,
              app development, and content creation.
            </p>
            <a
              href="https://wa.me/918292857826"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-fuchsia-300/30 bg-fuchsia-400/10 px-4 py-3 text-sm font-bold text-fuchsia-200 transition hover:bg-fuchsia-400/15"
            >
              <MessageCircle size={17} />
              WhatsApp Us
            </a>
          </div>

          <div>
            <h3 className="font-bold">Contact info</h3>
            <div className="mt-4 grid gap-3 text-sm text-muted-foreground">
              <a
                href="mailto:dmcacademy@gmail.com"
                className="hover:text-amber-200"
              >
                dmcacademy@gmail.com
              </a>
              <a
                href="https://maps.google.com/?q=Muzaffarpur,+Bihar"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition"
              >
                Location: Muzaffarpur, Bihar
              </a>
            </div>
            <div className="mt-5 flex gap-3">
              {[
                {
                  icon: Facebook,
                  href: "https://www.facebook.com/dynamicmediacraft",
                },
                {
                  icon: Instagram,
                  href: "https://www.instagram.com/dynamicmediacraftofficial/",
                },
                { icon: XIcon, href: "https://x.com/dynamic52290" },
                {
                  icon: Youtube,
                  href: "https://www.youtube.com/@DynamicMediaCraft",
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card/45 text-muted-foreground transition hover:border-amber-300/50 hover:text-amber-200"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold">Courses</h3>
            <div className="mt-4 grid gap-3 text-sm text-muted-foreground">
              {courses.map((course) => (
                <a
                  key={course.title}
                  href="#courses"
                  className="hover:text-amber-200"
                >
                  {course.title}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-4 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© Dynamic Media Craft. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="/privacy-policy" className="hover:text-amber-200">
              Privacy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-amber-200">
              Terms
            </Link>
            <Link to="/refund-policy" className="hover:text-amber-200">
              Refund
            </Link>
          </div>
        </div>
      </footer>

      <button
        type="button"
        aria-label="Go to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-6 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-300/30 bg-background/75 text-amber-200 shadow-2xl shadow-fuchsia-500/20 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-amber-300/10 hover:text-foreground sm:bottom-8 sm:right-8 ${
          showGoTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-5 opacity-0"
        }`}
      >
        <span className="academy-gradient-bg absolute inset-0 rounded-2xl opacity-15 blur-md" />
        <ArrowUp className="relative h-5 w-5" />
      </button>
    </main>
  );
};

export default DMCAcademy;
