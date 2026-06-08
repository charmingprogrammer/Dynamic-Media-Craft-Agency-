import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const XIcon = ({ size = 18 }: { size?: number }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2H21l-6.56 7.5L22 22h-6.828l-5.35-6.98L3.8 22H1l7.03-8.03L2 2h6.92l4.84 6.36L18.244 2zm-1.2 18h1.9L7.06 4h-2l12 16z" />
    </svg>
  );
};

const Footer = () => {
  return (
    <footer className="bg-background mt-20">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 items-start">
          {/* Brand */}
          <div className="max-w-sm">
            <a href="#" className="flex items-center gap-3">
              {/* Logo */}
              <img
                src="/logo.png"
                alt="Dynamic Media Craft"
                className="w-10 h-10 object-contain border-border rounded"
              />

              {/* Text */}
              <span className="text-2xl font-heading font-bold text-gradient">
                Dynamic Media Craft
              </span>
            </a>

            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Premium SEO websites, landing pages, local SEO, automation, and
              lead funnels for Indian businesses that want better enquiries.
            </p>

            {/* Social Links */}
            {/* Custome links for each of the platform */}

            <div className="flex gap-3 mt-6">
              {[
                {
                  name: "Facebook",
                  icon: Facebook,
                  href: "https://www.facebook.com/dynamicmediacraft",
                },
                {
                  name: "Instagram",
                  icon: Instagram,
                  href: "https://www.instagram.com/dynamicmediacraftofficial/",
                },
                {
                  name: "Linkedin",
                  icon: Linkedin,
                  href: "https://www.linkedin.com/company/dynamicmediacraft",
                },
                {
                  name: "X",
                  icon: XIcon,
                  href: "https://x.com/dynamic52290",
                },
                {
                  name: "Youtube",
                  icon: Youtube,
                  href: "https://www.youtube.com/@DynamicMediaCraft",
                },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-card border border-border hover:border-primary hover:scale-105 transition-all"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Company</h3>

            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link to="./about" className="hover:text-primary transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-primary transition">
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="hover:text-primary transition"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-and-conditions"
                  className="hover:text-primary transition"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/refund-policy"
                  className="hover:text-primary transition"
                >
                  Refund & Cancellation
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Contact (Small but powerful upgrade) */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Contact</h3>

            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a
                  href="mailto:dynamicmediacraft@gmail.com"
                  className="hover:text-primary transition"
                >
                  Dynamicmediacraft@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+918292857826"
                  className="hover:text-primary transition"
                >
                  +91 8292857826
                </a>
              </li>
              {/* open the map and show the location */}
              <li>
                <a
                  href="https://maps.google.com/?q=Muzaffarpur,+Bihar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition"
                >
                  Muzaffarpur, Bihar. Serving India.
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © {new Date().getFullYear()} Dynamic Media Craft. All rights
            reserved.
          </p>

          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link to="/about" className="hover:text-primary transition">
              About Us
            </Link>
            <Link to="/blog" className="hover:text-primary transition">
              Blog
            </Link>
            <Link
              to="/privacy-policy"
              className="hover:text-primary transition"
            >
              Privacy
            </Link>
            <Link
              to="/terms-and-conditions"
              className="hover:text-primary transition"
            >
              Terms
            </Link>
            <Link to="/refund-policy" className="hover:text-primary transition">
              Refund
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
