import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Slim hero banner */}
      <section
        className="relative pt-36 pb-6 overflow-hidden"
        style={{ background: "linear-gradient(180deg, hsl(214 26% 8%) 0%, hsl(214 26% 6%) 80%)" }}
      >
        {/* Star field dots */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {Array.from({ length: 40 }, (_, i) => {
            const left = ((i * 47 + 13) % 97).toFixed(2);
            const top = ((i * 31 + 7) % 85).toFixed(2);
            const opacity = (((i * 17) % 40) + 10) / 100;
            const size = ((i * 3) % 3) + 1;
            return (
              <span
                key={i}
                className="absolute rounded-full bg-white"
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  width: `${size}px`,
                  height: `${size}px`,
                  opacity,
                }}
              />
            );
          })}
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-[11px] tracking-[0.25em] uppercase text-muted-foreground mb-4 block"
          >
            Get in Touch
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-4xl sm:text-5xl font-bold text-foreground mb-3 leading-tight"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted-foreground text-sm max-w-sm mx-auto"
          >
            Tell us about your project and we'll be in touch within 24 hours.
          </motion.p>
        </div>
      </section>

      <ContactSection />
      <Footer />
    </div>
  );
};

export default ContactPage;
