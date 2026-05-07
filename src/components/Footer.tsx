import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Phone, Mail, MapPin } from "lucide-react";

// ── Data ────────────────────────────────────────────────────────────────────

const services = [
  { name: "Web Designing", href: "/services?service=web-designing" },
  { name: "App Development", href: "/services?service=app-development" },
  { name: "SEO Services", href: "/services?service=seo-services" },
  { name: "Social Media Marketing", href: "/services?service=social-media-marketing" },
  { name: "PPC Advertising", href: "/services?service=ppc-advertising" },
];

const usefulLinks = [
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Our Projects", href: "/projects" },
  { name: "Contact Us", href: "/contact" },
  { name: "Book Appointment", href: "/book-appointment" },
];

// ── Animated link component ─────────────────────────────────────────────────

const FooterLink = ({
  href,
  children,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) => {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-300 hover:text-primary leading-relaxed"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
        <span className="relative">
          {children}
        </span>
      </a>
    );
  }

  return (
    <Link
      to={href}
      className="group flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-300 hover:text-primary leading-relaxed"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-primary transition-transform duration-300 group-hover:scale-150" />
      <span className="relative transition-transform duration-300 group-hover:translate-x-1">
        {children}
      </span>
    </Link>
  );
};

// ── Column heading ──────────────────────────────────────────────────────────

const ColHeading = ({ children }: { children: React.ReactNode }) => (
  <h3 className="font-heading text-lg font-bold text-primary mb-6">
    {children}
  </h3>
);

// ── Main Footer ─────────────────────────────────────────────────────────────

const Footer = () => {
  const year = new Date().getFullYear();

  const colVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, delay: i * 0.1, ease: "easeOut" },
    }),
  };

  return (
    <footer
      className="relative bg-[#0e141a] pt-20"
    >

      {/* ── Main grid ── */}
      <div className="container mx-auto px-6 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Column 1 — Brand */}
          <motion.div
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={colVariants}
          >
            <Link to="/" className="inline-flex items-center gap-2 mb-6">
              <div className="relative w-8 h-8 flex items-center justify-center bg-black rounded-full border-2 border-primary/30 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-primary">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                  </svg>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-lg font-bold tracking-widest text-primary leading-tight">
                  D TECH
                </span>
                <span className="font-heading text-[10px] font-bold tracking-[0.2em] text-foreground leading-tight">
                  SOLUTION
                </span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground hover:bg-primary/80 transition-colors"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground hover:bg-primary/80 transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground hover:bg-primary/80 transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground hover:bg-primary/80 transition-colors"><Linkedin className="w-4 h-4" /></a>
              <a href="#" className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground hover:bg-primary/80 transition-colors"><Youtube className="w-4 h-4" /></a>
            </div>
          </motion.div>

          {/* Column 2 — Services */}
          <motion.div
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={colVariants}
          >
            <ColHeading>Our Services</ColHeading>
            <ul className="space-y-4">
              {services.map((s) => (
                <li key={s.name}>
                  <FooterLink href={s.href}>{s.name}</FooterLink>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3 — Useful Links */}
          <motion.div
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={colVariants}
          >
            <ColHeading>Usefull Links</ColHeading>
            <ul className="space-y-4">
              {usefulLinks.map((link) => (
                <li key={link.name}>
                  <FooterLink href={link.href}>{link.name}</FooterLink>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4 — Contact Info */}
          <motion.div
            custom={3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={colVariants}
          >
            <ColHeading>Contact Info</ColHeading>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <div className="flex flex-col text-sm text-muted-foreground">
                  <span>+1 844 621 2243</span>
                  <span>+1 902 418 1235</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">
                  contact@dtechsolution.org
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">
                  Los Angeles, California<br/>90016, USA
                </span>
              </li>
            </ul>
          </motion.div>

        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="bg-[#0b1014] py-5">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            Copyright © {year} <span className="text-primary font-semibold">D Tech Solution</span> All Right Reserved
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {["Terms & Conditions", "Privacy Policy", "Refund Policy"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm text-foreground hover:text-primary transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
