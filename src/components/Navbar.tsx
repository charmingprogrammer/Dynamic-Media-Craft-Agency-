import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Grid3X3,
  Home,
  Menu,
  MessageCircle,
  Sparkles,
  UserRound,
  WalletCards,
  X,
} from "lucide-react";

const navLinks = [
  {
    label: "Services",
    href: "/#services",
    section: "#services",
    icon: Grid3X3,
  },
  { label: "About", href: "/#about", section: "#about", icon: UserRound },
  {
    label: "Portfolio",
    href: "/#portfolio",
    section: "#portfolio",
    icon: BriefcaseBusiness,
  },
  {
    label: "Pricing",
    href: "/#pricing",
    section: "#pricing",
    icon: WalletCards,
  },
  {
    label: "Contact",
    href: "/#contact",
    section: "#contact",
    icon: MessageCircle,
  },
];

const Navbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      let currentSection = null;

      for (let index = navLinks.length - 1; index >= 0; index -= 1) {
        const link = navLinks[index];
        const section = document.querySelector(link.section);

        if (section && section.getBoundingClientRect().top <= 160) {
          currentSection = link;
          break;
        }
      }

      setActiveSection(currentSection?.href ?? "#");
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 px-4 pt-2 ">
      <div
        className={`nav-shell mx-auto max-w-7xl rounded-2xl border px-4 transition-all duration-300  ${
          scrolled
            ? "border-border bg-background/80 py-3 shadow-2xl shadow-black/20 backdrop-blur-2xl"
            : "border-white/10 bg-card/35 py-4 backdrop-blur-xl"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/"
            className="group flex min-w-0 items-center gap-3"
            aria-label="Dynamic Media Craft home"
            onClick={() => setIsOpen(false)}
          >
            <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background/80">
              <span className="absolute inset-0 rounded-xl bg-gradient-primary opacity-20 blur-md transition-opacity group-hover:opacity-40" />
              <img
                src="/logo.png"
                alt=""
                className="relative h-8 w-8 rounded object-contain"
              />
            </span>

            <span className="min-w-0">
              <span className="block truncate font-heading text-base font-bold text-gradient sm:text-lg">
                Dynamic Media Craft
              </span>
              <span className="hidden text-xs text-muted-foreground sm:block">
                Digital products that feel premium
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-2 rounded-2xl border border-border bg-background/45 p-1 lg:flex">
            <a
              href="/"
              className={`group inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${
                activeSection === "#"
                  ? "bg-primary/10 text-foreground"
                  : "text-muted-foreground hover:bg-card hover:text-foreground"
              }`}
            >
              <Home size={15} className="text-primary" />
              Home
            </a>

            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-xl px-4 py-2 text-sm font-medium transition ${
                  activeSection === link.href
                    ? "bg-primary/10 text-foreground"
                    : "text-muted-foreground hover:bg-card hover:text-foreground"
                }`}
              >
                <span className="nav-link-shine absolute inset-y-0 -left-8 w-8 rotate-12 bg-white/20 opacity-0 blur-sm transition group-hover:opacity-100" />
                <link.icon
                  size={15}
                  className={
                    activeSection === link.href ? "text-accent" : "text-primary"
                  }
                />
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <span className="hidden items-center gap-2 rounded-full border border-border bg-card/40 px-3 py-2 text-xs text-muted-foreground xl:inline-flex">
              <Sparkles size={14} className="text-accent" />
              Taking new projects
            </span>
            <a
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground glow-primary transition duration-300 hover:-translate-y-0.5 hover:opacity-95"
            >
              Get Started
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background/70 text-foreground transition hover:bg-card md:hidden"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden">
            <div className="mt-4 border-t border-border pt-4">
              <div className="grid gap-2">
                {[
                  { label: "Home", href: "/", section: "#", icon: Home },
                  ...navLinks,
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 transition ${
                      activeSection === link.href
                        ? "border-primary/30 bg-primary/10 text-foreground"
                        : "border-border bg-background/45 text-muted-foreground hover:bg-card hover:text-foreground"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="inline-flex items-center gap-3 text-sm font-medium">
                      <link.icon size={17} className="text-primary" />
                      {link.label}
                    </span>
                    <ArrowUpRight size={15} />
                  </a>
                ))}
              </div>

              <a
                href="/#contact"
                className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
                onClick={() => setIsOpen(false)}
              >
                Start Your Project
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
