import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Globe,
  Smartphone,
  AppWindow,
  Palette,
  Search,
  Share2,
  Megaphone,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Designing",
    desc: "We specialize in creating high-performance, user-friendly websites that help businesses thrive online.",
  },
  {
    icon: Smartphone,
    title: "App Development",
    desc: "Having a mobile app is essential for engaging with your customers and providing a seamless experience.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "Create the item you want at the right time with a group of people who know what they're doing.",
  },
  {
    icon: Search,
    title: "SEO Services",
    desc: "We understand the unique challenges and opportunities of optimizing a website for multiple countries.",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    desc: "we believe in empowering businesses with innovative tech solutions tailored to your unique needs.",
  },
  {
    icon: Megaphone,
    title: "PPC Advertising",
    desc: "Our expert PPC services are designed to maximize your ROI and help you reach your business goals faster.",
  },
];

const ServicesSection = () => {
  const navigate = useNavigate();

  return (
    <section id="services" className="relative py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-2 block">
            Our Services
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            We can help <span className="text-primary">to offer</span><br/>with IT group
          </h2>
        </motion.div>

        {/* 3-col desktop / 2-col tablet / 1-col mobile grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -5 }}
                onClick={() => navigate("/services")}
                className={`
                  group relative p-8 rounded cursor-pointer
                  bg-card border-t border-t-transparent
                  transition-all duration-300
                  hover:border-t-primary
                  hover:bg-card/80
                  hover:shadow-lg hover:shadow-primary/5
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50
                `}
                tabIndex={0}
                role="button"
                aria-label={`Explore ${service.title}`}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") navigate("/services"); }}
              >
                {/* Subtle top glow line on hover */}
                <span className="absolute inset-x-0 top-0 h-[2px] bg-primary scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100 pointer-events-none" />

                {/* Icon box */}
                <motion.div
                  className="w-14 h-14 rounded flex items-center justify-center mb-6 border border-primary/30 transition-all duration-300 group-hover:border-primary/60"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                >
                  <Icon className="w-7 h-7 text-primary transition-opacity duration-300 group-hover:opacity-90" />
                </motion.div>

                {/* Title */}
                <h3 className="font-heading text-lg font-bold text-foreground mb-3 transition-colors duration-200 group-hover:text-primary">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.desc}
                </p>

                {/* Ensure no extra elements here that were meant for "Explore" arrow */}
              </motion.div>
            );
          })}
        </div>

        {/* View all services CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <button
            onClick={() => navigate("/services")}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground font-bold text-[13px] tracking-widest uppercase transition-all duration-300 hover:bg-primary/90 hover:-translate-y-1 shadow-lg shadow-primary/20"
          >
            Explore All Services
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            >
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default ServicesSection;
