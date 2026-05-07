import { motion, AnimatePresence } from "framer-motion";
import type { Easing } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Globe, Smartphone, AppWindow, Palette,
  ShoppingCart, Cloud, Search, Lightbulb,
  Layers, Code2, Rocket, Zap, GitMerge,
  ArrowRight, Check, Share2, Megaphone,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import galaxyRing from "@/assets/space-circle.png";

// ── Star canvas hook ────────────────────────────────────────────────────────
function useStarCanvas(count = 120) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animId: number;
    const stars: { x: number; y: number; r: number; sp: number; op: number }[] = [];

    const init = () => {
      canvas.width = canvas.offsetWidth * devicePixelRatio;
      canvas.height = canvas.offsetHeight * devicePixelRatio;
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      stars.length = 0;
      const w = canvas.offsetWidth, h = canvas.offsetHeight;
      for (let i = 0; i < count; i++)
        stars.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 0.85 + 0.15, sp: Math.random() * 0.1 + 0.015, op: Math.random() * 0.45 + 0.08 });
    };

    let t = 0;
    const draw = () => {
      const w = canvas.offsetWidth, h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);
      t += 0.003;
      stars.forEach(s => {
        const tw = Math.sin(t * 2.2 + s.x + s.y) * 0.25 + 0.75;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,205,225,${s.op * tw})`;
        ctx.fill();
        s.y -= s.sp;
        if (s.y < -2) { s.y = h + 2; s.x = Math.random() * w; }
      });
      animId = requestAnimationFrame(draw);
    };

    init(); draw();
    window.addEventListener("resize", init);
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", init); };
  }, [count]);
  return ref;
}

// ── Fade-up variant ─────────────────────────────────────────────────────────
const EASE: Easing = "easeOut";
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, delay, ease: EASE },
});

// ── Section label ────────────────────────────────────────────────────────────
const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <span className="block text-[11px] tracking-[0.25em] uppercase text-muted-foreground mb-3">
    {children}
  </span>
);

// ── Services data ────────────────────────────────────────────────────────────
const SERVICES = [
  { Icon: Globe, title: "Web Designing", desc: "We specialize in creating high-performance, user-friendly websites that help businesses thrive online." },
  { Icon: Smartphone, title: "App Development", desc: "Having a mobile app is essential for engaging with your customers and providing a seamless experience." },
  { Icon: Palette, title: "UI/UX Design", desc: "Create the item you want at the right time with a group of people who know what they're doing." },
  { Icon: Search, title: "SEO Services", desc: "We understand the unique challenges and opportunities of optimizing a website for multiple countries." },
  { Icon: Share2, title: "Social Media Marketing", desc: "We believe in empowering businesses with innovative tech solutions tailored to your unique needs." },
  { Icon: Megaphone, title: "PPC Advertising", desc: "Our expert PPC services are designed to maximize your ROI and help you reach your business goals faster." },
];

// ── Approach steps ───────────────────────────────────────────────────────────
const STEPS = [
  { Icon: Search, title: "Discovery", desc: "We learn your goals, audience, and technical requirements." },
  { Icon: Lightbulb, title: "Strategy", desc: "A clear roadmap aligned with your business objectives." },
  { Icon: Layers, title: "Design", desc: "Wireframes and high-fidelity prototypes crafted with precision." },
  { Icon: Code2, title: "Development", desc: "Clean, maintainable code built with modern frameworks." },
  { Icon: Rocket, title: "Launch", desc: "Deployment, testing, and ongoing monitoring for reliability." },
];

// ── Why choose us ────────────────────────────────────────────────────────────
const REASONS = [
  { Icon: Zap, text: "Modern technology stack" },
  { Icon: GitMerge, text: "Scalable architecture" },
  { Icon: Rocket, text: "Performance-focused development" },
  { Icon: Palette, text: "User-centered design" },
  { Icon: Check, text: "Transparent communication" },
  { Icon: ArrowRight, text: "Reliable long-term support" },
];

// ── Story illustration SVG ───────────────────────────────────────────────────
const StoryIllustration = () => (
  <svg viewBox="0 0 340 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {/* Central star cluster */}
    <motion.circle cx="170" cy="150" r="36" stroke="rgba(160,190,255,0.12)" strokeWidth="1.5" fill="rgba(100,140,255,0.04)"
      animate={{ scale: [1, 1.06, 1], opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
    <circle cx="170" cy="150" r="12" fill="rgba(160,190,255,0.18)" />
    <circle cx="170" cy="150" r="5" fill="rgba(200,215,255,0.5)" />
    {/* Satellite nodes */}
    {[
      { cx: 80, cy: 80 }, { cx: 260, cy: 80 },
      { cx: 60, cy: 200 }, { cx: 280, cy: 210 },
      { cx: 170, cy: 265 }, { cx: 170, cy: 35 },
    ].map((n, i) => (
      <g key={i}>
        <motion.line x1="170" y1="150" x2={n.cx} y2={n.cy} stroke="rgba(160,190,255,0.08)" strokeWidth="1" strokeDasharray="4 7"
          animate={{ opacity: [0.15, 0.55, 0.15] }}
          transition={{ duration: 2.5 + i * 0.4, repeat: Infinity, delay: i * 0.3 }} />
        <motion.circle cx={n.cx} cy={n.cy} r="14" stroke="rgba(160,190,255,0.14)" strokeWidth="1.2" fill="rgba(100,140,255,0.05)"
          animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.9, 0.45] }}
          transition={{ duration: 3.5 + i * 0.5, repeat: Infinity, delay: i * 0.35 }} />
        <circle cx={n.cx} cy={n.cy} r="4" fill="rgba(180,210,255,0.4)" />
      </g>
    ))}
    {/* Ambient ring */}
    <circle cx="170" cy="150" r="85" stroke="rgba(160,190,255,0.05)" strokeWidth="1" fill="none" />
    <circle cx="170" cy="150" r="115" stroke="rgba(160,190,255,0.03)" strokeWidth="0.8" fill="none" />
  </svg>
);

// ── Main Page ────────────────────────────────────────────────────────────────
const AboutPage = () => {
  const heroCanvasRef = useStarCanvas(140);
  const storyCanvasRef = useStarCanvas(60);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      {/* ══════════════════════════════════════════
          SECTION 1 — HERO
      ══════════════════════════════════════════ */}
      <section
        className="relative min-h-[88vh] flex items-center overflow-hidden"
        style={{ background: "linear-gradient(180deg, hsl(0 0% 5%) 0%, hsl(0 0% 0%) 100%)" }}
      >
        <canvas ref={heroCanvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

        {/* Galaxy ring — behind hero text, tinted + blurred */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
            className="w-[600px] h-[600px] opacity-[0.09]"
            style={{ filter: "blur(2px) drop-shadow(0 0 60px rgba(120,160,255,0.12))", mixBlendMode: "screen" }}
          >
            <img src={galaxyRing} alt="" className="w-full h-full object-contain" draggable={false} />
          </motion.div>
        </div>

        {/* Floating micro particles */}
        {Array.from({ length: 18 }, (_, i) => {
          const left = ((i * 53 + 11) % 95).toFixed(1);
          const top = ((i * 37 + 17) % 82).toFixed(1);
          const size = ((i * 3) % 3) + 1;
          return (
            <motion.span
              key={i}
              className="pointer-events-none absolute rounded-full bg-white"
              style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, opacity: 0 }}
              animate={{ opacity: [0, 0.35, 0], y: [0, -14, 0] }}
              transition={{ duration: 4 + (i % 4), repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
            />
          );
        })}

        <div className="container mx-auto px-6 relative z-10 text-center pt-32 pb-20">
          <motion.div {...fadeUp(0)}>
            <SectionLabel>Who We Are</SectionLabel>
          </motion.div>
          <motion.h1
            {...fadeUp(0.1)}
            className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground mb-6 leading-tight"
          >
            About D Tech Solution
          </motion.h1>
          <motion.p
            {...fadeUp(0.18)}
            className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto mb-5 leading-relaxed"
          >
            Driving Digital Success, One Click at a Time.
          </motion.p>
          <motion.p
            {...fadeUp(0.26)}
            className="text-muted-foreground/70 text-sm max-w-xl mx-auto mb-12 leading-relaxed"
          >
            D Tech Solution is a modern digital agency focused on building high-performance websites, scalable applications, and intuitive digital experiences. We combine thoughtful design with modern technology to create solutions that help businesses grow in the digital world.
          </motion.p>
          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground/40">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="w-px h-10 bg-gradient-to-b from-white/20 to-transparent"
            />
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 2 — OUR STORY
      ══════════════════════════════════════════ */}
      <section className="relative py-24 lg:py-32 bg-background overflow-hidden">
        <canvas ref={storyCanvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-60" />
        {/* Nebula glow left */}
        <div className="pointer-events-none absolute -left-40 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(80,110,200,0.07) 0%, transparent 70%)", filter: "blur(40px)" }} />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left — Text */}
            <motion.div {...fadeUp(0)}>
              <SectionLabel>Our Story</SectionLabel>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
                Built to Help Businesses Grow
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                D Tech Solution was founded with a vision to help businesses build powerful digital products using modern technology and thoughtful design.
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                We believe that great digital experiences happen when strong engineering meets intuitive design. Our approach focuses on performance, scalability, and user-centered development.
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                From startups to growing businesses, we collaborate closely with our clients to transform ideas into reliable digital solutions.
              </p>
              {/* Stat row */}
              <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-white/[0.06]">
                {[
                  { num: "100+", label: "Projects delivered" },
                  { num: "50+", label: "Happy clients" },
                  { num: "4+", label: "Years of craft" },
                ].map((s, i) => (
                  <motion.div key={s.label} {...fadeUp(0.1 + i * 0.08)}>
                    <div className="font-heading text-2xl lg:text-3xl font-bold text-foreground">{s.num}</div>
                    <div className="text-[11px] text-muted-foreground mt-1 leading-tight">{s.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right — Illustration */}
            <motion.div
              {...fadeUp(0.15)}
              className="relative flex items-center justify-center"
            >
              <div className="pointer-events-none absolute w-[360px] h-[360px] rounded-full"
                style={{ background: "radial-gradient(circle, rgba(100,140,255,0.07) 0%, transparent 68%)", filter: "blur(30px)" }} />
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="w-full max-w-xs"
                style={{ filter: "drop-shadow(0 0 28px rgba(120,160,255,0.1))" }}
              >
                <StoryIllustration />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 3 — WHAT WE DO
      ══════════════════════════════════════════ */}
      <section
        className="relative py-24 lg:py-32 overflow-hidden"
        style={{ background: "linear-gradient(180deg, hsl(0 0% 0%) 0%, hsl(0 0% 3%) 100%)" }}
      >
        {/* Faint grid texture */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)", backgroundSize: "48px 48px" }} />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div {...fadeUp(0)} className="text-center mb-14">
            <SectionLabel>What We Do</SectionLabel>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Services</h2>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">
              End-to-end digital solutions covering every layer of the modern tech stack.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map(({ Icon, title, desc }, i) => (
              <motion.div
                key={title}
                {...fadeUp(i * 0.07)}
                whileHover={{ y: -5 }}
                className="group relative p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] cursor-default transition-all duration-300 hover:border-white/14 hover:bg-white/[0.04] hover:shadow-[0_8px_36px_rgba(255,255,255,0.03)]"
              >
                <span className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-white/0 to-transparent transition-all duration-300 group-hover:via-white/12 pointer-events-none" />
                <div className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/[0.07] flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-white/[0.08]">
                  <Icon className="w-4 h-4 text-foreground/70" />
                </div>
                <h3 className="font-heading text-sm font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-[13px] text-muted-foreground leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeUp(0.35)} className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-200 group"
            >
              Explore all services in detail
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 4 — OUR APPROACH
      ══════════════════════════════════════════ */}
      <section className="relative py-24 lg:py-32 bg-background overflow-hidden">
        {/* Ambient glow center */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center">
          <div className="w-[500px] h-[300px] rounded-full"
            style={{ background: "radial-gradient(ellipse, rgba(80,110,200,0.06) 0%, transparent 70%)", filter: "blur(50px)" }} />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div {...fadeUp(0)} className="text-center mb-14">
            <SectionLabel>How We Work</SectionLabel>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Approach</h2>
            <p className="text-muted-foreground text-sm max-w-sm mx-auto">
              A structured process built for clarity, quality, and reliable delivery.
            </p>
          </motion.div>

          {/* Step cards — horizontal scroll on mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {STEPS.map(({ Icon, title, desc }, i) => (
              <motion.div
                key={title}
                {...fadeUp(i * 0.09)}
                whileHover={{ y: -5 }}
                onHoverStart={() => setHoveredStep(i)}
                onHoverEnd={() => setHoveredStep(null)}
                className="relative group p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] transition-all duration-300 hover:border-white/14 hover:bg-white/[0.04]"
              >
                {/* Step number */}
                <div className="text-[10px] tracking-[0.2em] text-muted-foreground/30 mb-4 font-mono">
                  0{i + 1}
                </div>
                {/* Icon */}
                <div className="w-9 h-9 rounded-xl border border-white/[0.07] bg-white/[0.04] flex items-center justify-center mb-4 transition-all duration-300 group-hover:border-white/14">
                  <Icon className="w-4 h-4 text-foreground/60 group-hover:text-foreground/90 transition-colors duration-300" />
                </div>
                <h3 className="font-heading text-sm font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-[12px] text-muted-foreground leading-relaxed">{desc}</p>

                {/* Connector line (desktop, not last) */}
                {i < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-2 w-4 h-px bg-white/[0.06] z-10" />
                )}

                {/* Animated top edge */}
                <AnimatePresence>
                  {hoveredStep === i && (
                    <motion.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      exit={{ scaleX: 0 }}
                      className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent origin-left"
                    />
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 5 — WHY CHOOSE D TECH SOLUTION
      ══════════════════════════════════════════ */}
      <section
        className="relative py-24 lg:py-32 overflow-hidden"
        style={{ background: "linear-gradient(180deg, hsl(0 0% 3%) 0%, hsl(0 0% 0%) 100%)" }}
      >
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left — heading */}
            <motion.div {...fadeUp(0)}>
              <SectionLabel>Why Choose Us</SectionLabel>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
                Why D Tech Solution
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
                We bring precision, care, and modern engineering to every project — from discovery to long-term support.
              </p>
            </motion.div>

            {/* Right — reason grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {REASONS.map(({ Icon, text }, i) => (
                <motion.div
                  key={text}
                  {...fadeUp(0.08 + i * 0.07)}
                  className="group flex items-start gap-3 p-4 rounded-xl border border-white/[0.05] bg-white/[0.02] transition-all duration-300 hover:border-white/12 hover:bg-white/[0.04]"
                >
                  <div className="mt-0.5 shrink-0 w-7 h-7 rounded-lg border border-white/[0.07] bg-white/[0.04] flex items-center justify-center transition-all duration-300 group-hover:border-white/14">
                    <Icon className="w-3.5 h-3.5 text-foreground/60 group-hover:text-foreground/90 transition-colors duration-300" />
                  </div>
                  <span className="text-[13px] text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300 leading-relaxed pt-0.5">
                    {text}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 6 — VISION
      ══════════════════════════════════════════ */}
      <section className="relative py-24 lg:py-32 bg-background overflow-hidden">
        {/* Galaxy ring — centered decorative */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 140, repeat: Infinity, ease: "linear" }}
            className="w-[500px] h-[500px] opacity-[0.06]"
            style={{ filter: "blur(1px) drop-shadow(0 0 40px rgba(120,160,255,0.08))", mixBlendMode: "screen" }}
          >
            <img src={galaxyRing} alt="" className="w-full h-full object-contain" draggable={false} />
          </motion.div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div {...fadeUp(0)}>
              <SectionLabel>Looking Ahead</SectionLabel>
            </motion.div>
            <motion.h2
              {...fadeUp(0.1)}
              className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-8 leading-tight"
            >
              Our Vision
            </motion.h2>
            <motion.div
              {...fadeUp(0.18)}
              className="relative p-8 rounded-2xl border border-white/[0.07] bg-white/[0.02]"
            >
              {/* Top glow line */}
              <span className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-white/15 to-transparent" />
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                Our vision is to help businesses build powerful digital products that stand out in a competitive digital landscape.
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                We aim to combine design, technology, and innovation to create experiences that are visually compelling, highly functional, and built for scale.
              </p>
              {/* Quote mark */}
              <span className="absolute -top-4 left-8 text-5xl font-serif text-foreground/10 select-none leading-none">"</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 7 — CTA
      ══════════════════════════════════════════ */}
      <section
        className="relative py-24 lg:py-32 overflow-hidden border-t border-white/[0.05]"
        style={{ background: "linear-gradient(180deg, hsl(214 26% 6%) 0%, hsl(214 26% 8%) 100%)" }}
      >
        {/* Radial glow */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="w-[600px] h-[300px] rounded-full"
            style={{ background: "radial-gradient(ellipse, rgba(80,110,200,0.07) 0%, transparent 65%)", filter: "blur(60px)" }} />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div {...fadeUp(0)}>
            <SectionLabel>Ready to Start?</SectionLabel>
          </motion.div>
          <motion.h2
            {...fadeUp(0.1)}
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5 leading-tight max-w-2xl mx-auto"
          >
            Let's Build Something Great Together
          </motion.h2>
          <motion.p
            {...fadeUp(0.18)}
            className="text-muted-foreground text-sm max-w-md mx-auto mb-10 leading-relaxed"
          >
            If you're planning your next digital product or looking to improve your online presence, D Tech Solution is ready to help.
          </motion.p>
          <motion.div
            {...fadeUp(0.26)}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-foreground text-background text-sm font-semibold hover:opacity-90 transition-opacity duration-200"
            >
              Start a Project
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/[0.1] bg-white/[0.03] text-foreground/80 text-sm font-medium hover:border-white/20 hover:bg-white/[0.06] hover:text-foreground transition-all duration-200"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
