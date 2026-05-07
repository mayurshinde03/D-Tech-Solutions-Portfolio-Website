import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Projects", path: "/projects" },
  { name: "Pricing", path: "/pricing" },
  { name: "Blogs", path: "/blogs" },
  { name: "Faq", path: "/faq" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 transition-all duration-500">
      {/* Top Bar */}
      <div className="hidden lg:flex items-center justify-between bg-primary text-primary-foreground px-6 py-2 text-[13px] font-medium">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Phone className="w-3.5 h-3.5" />
            <span>+1 844 621 2243</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-3.5 h-3.5" />
            <span>+1 902 418 1235</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-3.5 h-3.5" />
            <span>contact@dtechsolution.org</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5" />
            <span>Los Angeles, California 90016, USA</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:opacity-75 transition-opacity"><Facebook className="w-4 h-4" /></a>
          <a href="#" className="hover:opacity-75 transition-opacity"><Instagram className="w-4 h-4" /></a>
          <a href="#" className="hover:opacity-75 transition-opacity"><Twitter className="w-4 h-4" /></a>
          <a href="#" className="hover:opacity-75 transition-opacity"><Linkedin className="w-4 h-4" /></a>
        </div>
      </div>

      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`w-full transition-all duration-500 ${scrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
            : "bg-background"
          }`}
      >
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2.5">
            {/* Mocked Logo to match image */}
            <div className="relative w-10 h-10 flex items-center justify-center bg-black rounded-full border-2 border-cyan-500/30 overflow-hidden">
               <div className="absolute inset-0 flex items-center justify-center text-cyan-400">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 animate-pulse">
                     <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                     {/* Atomic orbits */}
                     <ellipse cx="12" cy="12" rx="4" ry="10" transform="rotate(45 12 12)" stroke="currentColor"/>
                     <ellipse cx="12" cy="12" rx="4" ry="10" transform="rotate(135 12 12)" stroke="currentColor"/>
                  </svg>
               </div>
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-lg leading-tight font-bold tracking-widest text-cyan-400">
                D TECH
              </span>
              <span className="font-heading text-[10px] leading-tight font-bold tracking-[0.2em] text-foreground">
                SOLUTION
              </span>
            </div>
          </Link>

          <ul className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const active = location.pathname === link.path;
              const linkClass = `relative text-[14px] font-medium transition-colors duration-300 hover:text-primary group ${active ? "text-primary" : "text-muted-foreground"
                }`;
              return (
                <li key={link.name}>
                  <Link to={link.path} className={linkClass}>
                    {link.name}
                    <span
                      className={`absolute -bottom-1 left-0 h-px bg-primary transition-all duration-300 ${active ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                    />
                  </Link>
                </li>
              );
            })}
            <li>
              <Link to="/book-appointment" className="ml-4 px-6 py-2.5 text-[13px] font-bold tracking-wider text-primary-foreground bg-primary hover:bg-primary/90 transition-colors uppercase">
                Book An Appointment
              </Link>
            </li>
          </ul>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex flex-col gap-1.5"
          aria-label="Toggle menu"
        >
          <span
            className={`block h-px w-5 bg-foreground transition-transform duration-300 ${mobileOpen ? "rotate-45 translate-y-[4px]" : ""
              }`}
          />
          <span
            className={`block h-px w-5 bg-foreground transition-opacity duration-300 ${mobileOpen ? "opacity-0" : ""
              }`}
          />
          <span
            className={`block h-px w-5 bg-foreground transition-transform duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[4px]" : ""
              }`}
          />
        </button>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-background border-b border-border pb-4"
        >
          <ul className="flex flex-col items-center gap-6 py-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/book-appointment"
                onClick={() => setMobileOpen(false)}
                className="px-6 py-2.5 text-sm font-medium text-primary-foreground bg-primary rounded-md hover:bg-primary/90 transition-colors"
              >
                Book Appointment
              </Link>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.nav>
    </div>
  );
};

export default Navbar;