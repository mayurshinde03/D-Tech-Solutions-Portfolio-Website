import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ── Types ───────────────────────────────────────────────────────────────────

interface Service {
  id: string;
  title: string;
  shortDesc: string;
  description: string;
  features: string[];
  approach: string;
  technologies: string[];
  IllustrationComponent: React.FC<{ active: boolean }>;
}

// ── Inline SVG Illustrations ────────────────────────────────────────────────

const WebDevIllustration: React.FC<{ active: boolean }> = ({ active }) => (
  <svg viewBox="0 0 360 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {/* Browser frame */}
    <rect x="40" y="40" width="280" height="200" rx="12" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" fill="rgba(255,255,255,0.02)" />
    <rect x="40" y="40" width="280" height="32" rx="12" fill="rgba(255,255,255,0.04)" />
    <circle cx="60" cy="56" r="4" fill="rgba(255,255,255,0.15)" />
    <circle cx="76" cy="56" r="4" fill="rgba(255,255,255,0.10)" />
    <circle cx="92" cy="56" r="4" fill="rgba(255,255,255,0.06)" />
    <rect x="110" y="50" width="150" height="12" rx="6" fill="rgba(255,255,255,0.05)" />
    {/* Content lines */}
    <rect x="60" y="92" width="100" height="6" rx="3" fill="rgba(255,255,255,0.18)" />
    <rect x="60" y="106" width="160" height="4" rx="2" fill="rgba(255,255,255,0.07)" />
    <rect x="60" y="118" width="140" height="4" rx="2" fill="rgba(255,255,255,0.05)" />
    <rect x="60" y="130" width="120" height="4" rx="2" fill="rgba(255,255,255,0.05)" />
    {/* Code block */}
    <rect x="60" y="152" width="240" height="60" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
    <rect x="72" y="164" width="60" height="3" rx="1.5" fill="rgba(120,180,255,0.4)" />
    <rect x="140" y="164" width="40" height="3" rx="1.5" fill="rgba(180,220,180,0.35)" />
    <rect x="72" y="174" width="90" height="3" rx="1.5" fill="rgba(255,255,255,0.12)" />
    <rect x="72" y="184" width="70" height="3" rx="1.5" fill="rgba(180,160,255,0.3)" />
    {/* Floating orbit nodes */}
    <motion.circle cx="310" cy="140" r="18" stroke="rgba(180,200,255,0.15)" strokeWidth="1.2" fill="rgba(100,140,255,0.05)"
      animate={active ? { scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] } : {}}
      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }} />
    <motion.circle cx="310" cy="140" r="6" fill="rgba(140,180,255,0.5)"
      animate={active ? { scale: [1, 1.3, 1] } : {}}
      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }} />
    <motion.circle cx="50" cy="260" r="22" stroke="rgba(180,200,255,0.1)" strokeWidth="1" fill="rgba(80,120,220,0.04)"
      animate={active ? { scale: [1, 1.06, 1], opacity: [0.4, 0.8, 0.4] } : {}}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }} />
    {/* Connection line */}
    <motion.line x1="292" y1="140" x2="260" y2="180" stroke="rgba(140,180,255,0.12)" strokeWidth="1"
      animate={active ? { opacity: [0.2, 0.6, 0.2] } : {}}
      transition={{ duration: 3, repeat: Infinity }} />
  </svg>
);

const MobileIllustration: React.FC<{ active: boolean }> = ({ active }) => (
  <svg viewBox="0 0 360 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {/* Phone left */}
    <rect x="80" y="30" width="80" height="145" rx="14" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" fill="rgba(255,255,255,0.02)" />
    <rect x="108" y="38" width="24" height="4" rx="2" fill="rgba(255,255,255,0.07)" />
    <rect x="88" y="52" width="64" height="8" rx="4" fill="rgba(255,255,255,0.1)" />
    <rect x="88" y="68" width="64" height="32" rx="6" fill="rgba(255,255,255,0.04)" />
    <rect x="88" y="108" width="64" height="4" rx="2" fill="rgba(255,255,255,0.06)" />
    <rect x="88" y="118" width="50" height="4" rx="2" fill="rgba(255,255,255,0.04)" />
    <rect x="88" y="136" width="64" height="22" rx="5" fill="rgba(120,160,255,0.12)" stroke="rgba(120,160,255,0.2)" strokeWidth="1" />
    <circle cx="120" cy="158" r="5" fill="rgba(255,255,255,0.12)" />
    {/* Phone right */}
    <rect x="200" y="55" width="80" height="145" rx="14" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" fill="rgba(255,255,255,0.015)" />
    <rect x="228" y="63" width="24" height="4" rx="2" fill="rgba(255,255,255,0.05)" />
    <rect x="208" y="77" width="64" height="28" rx="6" fill="rgba(255,255,255,0.04)" />
    <rect x="208" y="113" width="64" height="4" rx="2" fill="rgba(255,255,255,0.06)" />
    <rect x="208" y="123" width="50" height="4" rx="2" fill="rgba(255,255,255,0.04)" />
    <rect x="208" y="133" width="64" height="4" rx="2" fill="rgba(255,255,255,0.03)" />
    <rect x="208" y="153" width="64" height="22" rx="5" fill="rgba(180,140,255,0.1)" stroke="rgba(180,140,255,0.18)" strokeWidth="1" />
    {/* Connection arcs */}
    <motion.path d="M 160 103 Q 180 90 200 103" stroke="rgba(180,200,255,0.2)" strokeWidth="1.2" fill="none"
      animate={active ? { opacity: [0.2, 0.7, 0.2] } : {}}
      transition={{ duration: 2.5, repeat: Infinity }} />
    {/* Floating particles */}
    {[{ cx: 290, cy: 40 }, { cx: 60, cy: 220 }, { cx: 330, cy: 200 }].map((p, i) => (
      <motion.circle key={i} cx={p.cx} cy={p.cy} r="5" fill="rgba(180,200,255,0.15)"
        animate={active ? { scale: [1, 1.4, 1], opacity: [0.3, 0.8, 0.3] } : {}}
        transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.8 }} />
    ))}
    {/* iOS/Android chip labels */}
    <rect x="70" y="195" width="50" height="16" rx="4" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
    <rect x="80" y="200" width="30" height="3" rx="1.5" fill="rgba(255,255,255,0.12)" />
    <rect x="200" y="217" width="50" height="16" rx="4" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
    <rect x="210" y="222" width="30" height="3" rx="1.5" fill="rgba(255,255,255,0.12)" />
  </svg>
);

const WebAppIllustration: React.FC<{ active: boolean }> = ({ active }) => (
  <svg viewBox="0 0 360 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {/* Central hub */}
    <motion.circle cx="180" cy="155" r="30" stroke="rgba(140,190,255,0.2)" strokeWidth="1.5" fill="rgba(100,160,255,0.05)"
      animate={active ? { scale: [1, 1.05, 1], opacity: [0.6, 1, 0.6] } : {}}
      transition={{ duration: 4, repeat: Infinity }} />
    <circle cx="180" cy="155" r="10" fill="rgba(140,190,255,0.25)" />
    {/* Nodes */}
    {[
      { x: 80, y: 80 }, { x: 280, y: 80 }, { x: 60, y: 200 },
      { x: 300, y: 200 }, { x: 180, y: 270 }
    ].map((n, i) => (
      <g key={i}>
        <motion.line x1="180" y1="155" x2={n.x} y2={n.y} stroke="rgba(140,190,255,0.1)" strokeWidth="1" strokeDasharray="4 6"
          animate={active ? { opacity: [0.2, 0.6, 0.2] } : {}}
          transition={{ duration: 2.5 + i * 0.4, repeat: Infinity, delay: i * 0.3 }} />
        <motion.circle cx={n.x} cy={n.y} r="16" stroke="rgba(180,210,255,0.15)" strokeWidth="1.2" fill="rgba(100,150,255,0.06)"
          animate={active ? { scale: [1, 1.1, 1], opacity: [0.5, 0.9, 0.5] } : {}}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.4 }} />
        <circle cx={n.x} cy={n.y} r="5" fill="rgba(180,210,255,0.3)" />
      </g>
    ))}
    {/* API labels */}
    <rect x="44" y="186" width="32" height="12" rx="3" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.07)" strokeWidth="0.8" />
    <rect x="47" y="190" width="26" height="3" rx="1.5" fill="rgba(120,180,255,0.2)" />
    <rect x="284" y="72" width="32" height="12" rx="3" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.07)" strokeWidth="0.8" />
    <rect x="287" y="76" width="26" height="3" rx="1.5" fill="rgba(180,140,255,0.2)" />
  </svg>
);

const UIUXIllustration: React.FC<{ active: boolean }> = ({ active }) => (
  <svg viewBox="0 0 360 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {/* Design canvas */}
    <rect x="60" y="40" width="240" height="180" rx="10" stroke="rgba(255,255,255,0.09)" strokeWidth="1.5" fill="rgba(255,255,255,0.02)" />
    {/* Color swatches */}
    {[
      { x: 75, color: "rgba(100,150,255,0.5)" },
      { x: 100, color: "rgba(180,120,255,0.5)" },
      { x: 125, color: "rgba(100,220,200,0.5)" },
      { x: 150, color: "rgba(255,200,100,0.4)" },
    ].map((s, i) => (
      <motion.circle key={i} cx={s.x} cy={70} r="9" fill={s.color}
        animate={active ? { scale: [1, 1.15, 1] } : {}}
        transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4 }} />
    ))}
    {/* UI card elements */}
    <rect x="78" y="90" width="90" height="55" rx="7" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
    <rect x="86" y="98" width="50" height="5" rx="2.5" fill="rgba(255,255,255,0.15)" />
    <rect x="86" y="110" width="70" height="3" rx="1.5" fill="rgba(255,255,255,0.07)" />
    <rect x="86" y="118" width="60" height="3" rx="1.5" fill="rgba(255,255,255,0.05)" />
    <rect x="86" y="128" width="40" height="10" rx="4" fill="rgba(120,160,255,0.2)" />
    {/* Wireframe panel */}
    <rect x="183" y="90" width="100" height="55" rx="7" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 3" />
    <rect x="191" y="98" width="40" height="5" rx="2.5" fill="rgba(255,255,255,0.08)" />
    <rect x="191" y="110" width="80" height="3" rx="1.5" fill="rgba(255,255,255,0.05)" />
    <rect x="191" y="118" width="60" height="3" rx="1.5" fill="rgba(255,255,255,0.04)" />
    {/* Prototype arrow */}
    <motion.path d="M 175 117 L 185 117" stroke="rgba(200,200,255,0.3)" strokeWidth="1.5" markerEnd="url(#arrow)"
      animate={active ? { opacity: [0.3, 0.8, 0.3] } : {}}
      transition={{ duration: 2, repeat: Infinity }} />
    {/* Typography guide */}
    <rect x="78" y="158" width="202" height="40" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
    <rect x="86" y="165" width="80" height="6" rx="3" fill="rgba(255,255,255,0.12)" />
    <rect x="86" y="177" width="140" height="3" rx="1.5" fill="rgba(255,255,255,0.06)" />
    <rect x="86" y="185" width="100" height="3" rx="1.5" fill="rgba(255,255,255,0.04)" />
    {/* Floating cursor */}
    <motion.g
      animate={active ? { x: [0, 12, 0], y: [0, -8, 0] } : {}}
      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}>
      <polygon points="265,235 258,265 265,260 272,270 278,265 269,255 278,250" fill="rgba(220,220,255,0.6)" />
    </motion.g>
  </svg>
);

const EcomIllustration: React.FC<{ active: boolean }> = ({ active }) => (
  <svg viewBox="0 0 360 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {/* Cart */}
    <motion.g animate={active ? { y: [0, -5, 0] } : {}} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
      <rect x="100" y="60" width="160" height="110" rx="12" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" fill="rgba(255,255,255,0.02)" />
      {/* Product items */}
      <rect x="115" y="75" width="55" height="55" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
      <rect x="123" y="83" width="40" height="28" rx="4" fill="rgba(180,200,255,0.1)" />
      <rect x="123" y="117" width="40" height="4" rx="2" fill="rgba(255,255,255,0.08)" />
      <rect x="180" y="75" width="65" height="26" rx="6" fill="rgba(255,255,255,0.03)" />
      <rect x="188" y="82" width="50" height="4" rx="2" fill="rgba(255,255,255,0.1)" />
      <rect x="188" y="90" width="40" height="3" rx="1.5" fill="rgba(255,255,255,0.05)" />
      <rect x="180" y="108" width="65" height="14" rx="4" fill="rgba(120,180,255,0.12)" stroke="rgba(120,180,255,0.2)" strokeWidth="1" />
      <rect x="192" y="113" width="40" height="3" rx="1.5" fill="rgba(255,255,255,0.2)" />
      {/* Price */}
      <rect x="115" y="143" width="60" height="18" rx="5" fill="rgba(255,255,255,0.04)" />
      <rect x="121" y="148" width="48" height="5" rx="2.5" fill="rgba(100,200,150,0.3)" />
    </motion.g>
    {/* Payment badge */}
    <motion.rect x="120" y="190" width="120" height="50" rx="10" stroke="rgba(100,200,150,0.2)" strokeWidth="1.2" fill="rgba(100,200,150,0.04)"
      animate={active ? { scale: [1, 1.03, 1] } : {}}
      transition={{ duration: 3, repeat: Infinity }}>
    </motion.rect>
    <rect x="133" y="202" width="30" height="18" rx="4" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.07)" strokeWidth="0.8" />
    <rect x="137" y="207" width="22" height="3" rx="1.5" fill="rgba(100,200,150,0.3)" />
    <rect x="174" y="205" width="50" height="4" rx="2" fill="rgba(255,255,255,0.1)" />
    <rect x="174" y="214" width="36" height="3" rx="1.5" fill="rgba(255,255,255,0.05)" />
    {/* Floating particles */}
    {[{ cx: 300, cy: 80 }, { cx: 60, cy: 150 }, { cx: 310, cy: 240 }].map((p, i) => (
      <motion.circle key={i} cx={p.cx} cy={p.cy} r="6" fill="rgba(100,200,150,0.15)"
        animate={active ? { scale: [1, 1.5, 1], opacity: [0.2, 0.7, 0.2] } : {}}
        transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.7 }} />
    ))}
  </svg>
);

const CloudIllustration: React.FC<{ active: boolean }> = ({ active }) => (
  <svg viewBox="0 0 360 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {/* Cloud shape */}
    <motion.g animate={active ? { y: [0, -6, 0] } : {}} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
      <ellipse cx="180" cy="110" rx="80" ry="42" fill="rgba(140,190,255,0.06)" stroke="rgba(140,190,255,0.15)" strokeWidth="1.5" />
      <ellipse cx="140" cy="124" rx="46" ry="30" fill="rgba(140,190,255,0.05)" stroke="rgba(140,190,255,0.1)" strokeWidth="1" />
      <ellipse cx="220" cy="124" rx="46" ry="30" fill="rgba(140,190,255,0.05)" stroke="rgba(140,190,255,0.1)" strokeWidth="1" />
      {/* Cloud label text-like shapes */}
      <rect x="155" y="102" width="50" height="5" rx="2.5" fill="rgba(255,255,255,0.12)" />
      <rect x="162" y="112" width="36" height="3" rx="1.5" fill="rgba(255,255,255,0.07)" />
    </motion.g>
    {/* Server nodes below cloud */}
    {[{ x: 90, label: "Node A" }, { x: 180, label: "Node B" }, { x: 270, label: "Node C" }].map((n, i) => (
      <g key={i}>
        {/* Dashed drop line */}
        <motion.line x1={n.x} y1="155" x2={n.x} y2="200" stroke="rgba(140,190,255,0.12)" strokeWidth="1" strokeDasharray="3 5"
          animate={active ? { opacity: [0.2, 0.7, 0.2] } : {}}
          transition={{ duration: 2 + i * 0.5, repeat: Infinity, delay: i * 0.4 }} />
        <motion.rect x={n.x - 28} y="200" width="56" height="40" rx="7" stroke="rgba(140,190,255,0.15)" strokeWidth="1.2" fill="rgba(100,160,255,0.04)"
          animate={active ? { scale: [1, 1.04, 1], opacity: [0.6, 1, 0.6] } : {}}
          transition={{ duration: 3 + i * 0.6, repeat: Infinity, delay: i * 0.5 }} />
        <rect x={n.x - 18} y="210" width="36" height="3" rx="1.5" fill="rgba(255,255,255,0.1)" />
        <rect x={n.x - 18} y="217" width="26" height="2.5" rx="1.25" fill="rgba(255,255,255,0.06)" />
        <rect x={n.x - 18} y="223" width="20" height="2.5" rx="1.25" fill="rgba(140,190,255,0.15)" />
      </g>
    ))}
    {/* Connecting arc between nodes */}
    <motion.path d="M 90 220 Q 180 190 270 220" stroke="rgba(140,190,255,0.1)" strokeWidth="1" fill="none"
      animate={active ? { opacity: [0.15, 0.5, 0.15] } : {}}
      transition={{ duration: 3, repeat: Infinity }} />
    {/* CI/CD pipeline dots */}
    {[60, 110, 160, 210, 260, 310].map((x, i) => (
      <motion.circle key={i} cx={x} cy="265" r="4" fill="rgba(140,190,255,0.2)"
        animate={active ? { scale: [1, 1.6, 1], opacity: [0.2, 0.9, 0.2] } : {}}
        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }} />
    ))}
    <line x1="62" y1="265" x2="308" y2="265" stroke="rgba(140,190,255,0.07)" strokeWidth="1" />
    <rect x="140" y="275" width="80" height="3" rx="1.5" fill="rgba(255,255,255,0.05)" />
  </svg>
);

// ── Service Data ────────────────────────────────────────────────────────────

const SERVICES: Service[] = [
  {
    id: "web-designing",
    title: "Web Designing",
    shortDesc: "High-performance, SEO-friendly websites built with modern frameworks.",
    description:
      "We specialize in creating high-performance, user-friendly websites that help businesses thrive online. From sleek landing pages to complex corporate portals, our web design services are tailored to meet your unique needs and drive measurable results.",
    features: [
      "Responsive & Mobile-First Design",
      "SEO-friendly architecture",
      "Custom UI/UX",
      "Performance optimization",
      "Content Management Systems",
      "Scalable infrastructure",
    ],
    approach:
      "Agile sprints with continuous delivery, code reviews, and close collaboration with stakeholders at every stage.",
    technologies: ["React", "Next.js", "Node.js", "WordPress", "Tailwind CSS"],
    IllustrationComponent: WebDevIllustration,
  },
  {
    id: "app-development",
    title: "App Development",
    shortDesc: "Native and cross-platform apps for iOS and Android.",
    description:
      "Having a mobile app is essential for engaging with your customers and providing a seamless experience. We create native and cross-platform mobile applications that deliver powerful performance across all devices.",
    features: [
      "iOS and Android development",
      "Cross-platform frameworks",
      "Performance optimization",
      "Secure backend integration",
      "Push notifications & analytics",
      "Offline-first architecture",
    ],
    approach:
      "Component-driven architecture with continuous integration, automated testing, and staged rollouts for every platform.",
    technologies: ["React Native", "Flutter", "Firebase", "Swift", "Kotlin"],
    IllustrationComponent: MobileIllustration,
  },
  {
    id: "seo-services",
    title: "SEO Services",
    shortDesc: "Drive organic traffic and rank higher on search engines.",
    description:
      "We understand the unique challenges and opportunities of optimizing a website for multiple countries. Our expert SEO services are designed to increase your visibility, drive organic traffic, and boost your search engine rankings.",
    features: [
      "On-page Optimization",
      "Off-page Link Building",
      "Technical SEO Audits",
      "Keyword Research",
      "Local SEO",
      "Content Strategy",
    ],
    approach:
      "Data-driven analysis, continuous monitoring, and ethical white-hat SEO practices to ensure sustainable growth.",
    technologies: ["Google Analytics", "Ahrefs", "SEMrush", "Search Console"],
    IllustrationComponent: WebAppIllustration,
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    shortDesc: "User-centered design systems and interactive prototypes.",
    description:
      "Create the item you want at the right time with a group of people who know what they're doing. Our design process focuses on creating intuitive, engaging, and visually compelling digital experiences.",
    features: [
      "User-centered design",
      "Design systems",
      "Interactive prototypes",
      "Usability optimization",
      "Accessibility compliance",
      "Brand consistency",
    ],
    approach:
      "Discovery workshops → wireframes → high-fidelity prototypes → user testing → handoff with full design tokens.",
    technologies: ["Figma", "Adobe XD", "Storybook", "Framer", "Zeroheight"],
    IllustrationComponent: UIUXIllustration,
  },
  {
    id: "social-media",
    title: "Social Media Marketing",
    shortDesc: "Engage your audience and build brand awareness on social platforms.",
    description:
      "We believe in empowering businesses with innovative tech solutions tailored to your unique needs. Our social media marketing strategies help you connect with your target audience, build brand loyalty, and drive conversions.",
    features: [
      "Content Creation & Curation",
      "Community Management",
      "Paid Social Advertising",
      "Influencer Partnerships",
      "Analytics & Reporting",
      "Brand Strategy",
    ],
    approach:
      "Targeted campaigns based on audience insights, engaging creatives, and continuous performance tracking.",
    technologies: ["Facebook Ads", "Instagram", "LinkedIn", "Hootsuite", "Buffer"],
    IllustrationComponent: EcomIllustration,
  },
  {
    id: "ppc-advertising",
    title: "PPC Advertising",
    shortDesc: "Maximize your ROI with targeted pay-per-click campaigns.",
    description:
      "Our expert PPC services are designed to maximize your ROI and help you reach your business goals faster. We create highly targeted ad campaigns that drive quality traffic and convert leads into customers.",
    features: [
      "Search Ads Setup & Management",
      "Display & Retargeting Ads",
      "A/B Testing & Optimization",
      "Conversion Tracking",
      "Ad Copywriting",
      "Budget Management",
    ],
    approach:
      "Data-driven bidding strategies, compelling ad copy, and continuous optimization to lower CPC and increase conversions.",
    technologies: ["Google Ads", "Bing Ads", "Google Tag Manager", "Data Studio"],
    IllustrationComponent: CloudIllustration,
  },
];

// ── Service Card ────────────────────────────────────────────────────────────

const ServiceCard: React.FC<{
  service: Service;
  active: boolean;
  index: number;
  onClick: () => void;
}> = ({ service, active, index, onClick }) => {
  const { IllustrationComponent } = service;
  return (
    <motion.button
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      onClick={onClick}
      className={`relative group text-left w-full rounded-2xl border transition-all duration-300 p-6 cursor-pointer focus:outline-none ${
        active
          ? "border-white/20 bg-white/[0.06] shadow-[0_0_40px_rgba(255,255,255,0.04)]"
          : "border-white/[0.06] bg-white/[0.02] hover:border-white/12 hover:bg-white/[0.04]"
      }`}
    >
      {/* Active glow border top */}
      {active && (
        <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-t-2xl" />
      )}

      {/* Mini illustration thumbnail */}
      <div className="w-full h-28 mb-4 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
        <IllustrationComponent active={active} />
      </div>

      <h3 className={`font-heading text-sm font-semibold mb-1.5 transition-colors duration-200 ${active ? "text-foreground" : "text-foreground/70 group-hover:text-foreground"}`}>
        {service.title}
      </h3>
      <p className="text-[12px] text-muted-foreground leading-relaxed">{service.shortDesc}</p>

      {/* Bottom indicator */}
      {active && (
        <motion.span
          layoutId="active-indicator"
          className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-b-2xl"
        />
      )}
    </motion.button>
  );
};

// ── Detail Panel ────────────────────────────────────────────────────────────

const DetailPanel: React.FC<{ service: Service }> = ({ service }) => {
  const { IllustrationComponent } = service;
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={service.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
      >
        {/* Left: Text */}
        <div>
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-3 block"
          >
            Service Details
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-5 leading-tight"
          >
            {service.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-sm leading-relaxed mb-8"
          >
            {service.description}
          </motion.p>

          {/* Key Features */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mb-8">
            <h4 className="text-[11px] tracking-[0.16em] uppercase text-muted-foreground mb-4">Key Features</h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.features.map((f, i) => (
                <motion.li
                  key={f}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.28 + i * 0.05 }}
                  className="flex items-start gap-2.5 text-[13px] text-muted-foreground"
                >
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-foreground/40 shrink-0" />
                  {f}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Development Approach */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mb-8 p-5 rounded-xl border border-white/[0.06] bg-white/[0.02]">
            <h4 className="text-[11px] tracking-[0.16em] uppercase text-muted-foreground mb-3">Development Approach</h4>
            <p className="text-[13px] text-muted-foreground leading-relaxed">{service.approach}</p>
          </motion.div>

          {/* Technologies */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            <h4 className="text-[11px] tracking-[0.16em] uppercase text-muted-foreground mb-3">Technologies Used</h4>
            <div className="flex flex-wrap gap-2">
              {service.technologies.map((t, i) => (
                <motion.span
                  key={t}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.42 + i * 0.04 }}
                  className="px-3 py-1.5 text-[11px] font-medium rounded-lg border border-white/[0.08] bg-white/[0.03] text-foreground/60 tracking-wide"
                >
                  {t}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right: Illustration */}
        <div className="relative flex items-center justify-center">
          {/* Ambient glow */}
          <div
            className="absolute rounded-full pointer-events-none"
            style={{
              width: "380px",
              height: "380px",
              background: "radial-gradient(circle, rgba(100,140,255,0.06) 0%, transparent 70%)",
              filter: "blur(24px)",
            }}
          />
          <motion.div
            className="relative w-full max-w-sm"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{ filter: "drop-shadow(0 0 30px rgba(120,160,255,0.12))" }}
          >
            <IllustrationComponent active={true} />
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

// ── Page ────────────────────────────────────────────────────────────────────

const ServicesPage = () => {
  const location = useLocation();
  const detailRef = useRef<HTMLDivElement>(null);

  const queryParams = new URLSearchParams(location.search);
  const serviceParam = queryParams.get("service");

  const initialServiceId = serviceParam && SERVICES.some((s) => s.id === serviceParam)
    ? serviceParam
    : SERVICES[0].id;

  const [activeId, setActiveId] = useState<string>(initialServiceId);

  useEffect(() => {
    if (serviceParam && SERVICES.some((s) => s.id === serviceParam)) {
      setActiveId(serviceParam);
      setTimeout(() => {
        detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [serviceParam]);

  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  const handleSelect = (id: string) => {
    setActiveId(id);
    // Small delay so state updates first, then scroll
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  // Background star canvas
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animId: number;
    const stars: { x: number; y: number; r: number; speed: number; opacity: number }[] = [];

    const init = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
      stars.length = 0;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      for (let i = 0; i < 180; i++) {
        stars.push({
          x: Math.random() * w, y: Math.random() * h,
          r: Math.random() * 0.9 + 0.2,
          speed: Math.random() * 0.1 + 0.015,
          opacity: Math.random() * 0.4 + 0.05,
        });
      }
    };

    let t = 0;
    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);
      t += 0.003;
      stars.forEach((s) => {
        const tw = Math.sin(t * 2.2 + s.x + s.y) * 0.25 + 0.75;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,205,225,${s.opacity * tw})`;
        ctx.fill();
        s.y -= s.speed;
        if (s.y < -2) { s.y = h + 2; s.x = Math.random() * w; }
      });
      animId = requestAnimationFrame(draw);
    };

    init();
    draw();
    window.addEventListener("resize", init);
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", init); };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero banner */}
      <section
        className="relative pt-36 pb-20 overflow-hidden"
        style={{ background: "linear-gradient(180deg, hsl(214 26% 8%) 0%, hsl(214 26% 6%) 60%)" }}
      >
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-[11px] tracking-[0.25em] uppercase text-muted-foreground mb-4 block"
          >
            What We Do
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-5 leading-tight"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto text-sm leading-relaxed"
          >
            D Tech Solution is a premium <strong className="font-normal text-foreground">web development company</strong> and mobile app development agency offering scalable digital solutions. From <strong className="font-normal text-foreground">UI UX design</strong> and SEO Services to <strong className="font-normal text-foreground">social media marketing</strong> and <strong className="font-normal text-foreground">PPC Advertising</strong>, our end-to-end services are built for performance, scalability, and lasting impact. Select a service to explore what we deliver.
          </motion.p>
          {/* CTA back to home */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="mt-8"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[12px] text-muted-foreground hover:text-foreground transition-colors duration-200 group"
            >
              <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back to Home
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services grid */}
      <section className="relative py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {SERVICES.map((s, i) => (
              <ServiceCard
                key={s.id}
                service={s}
                active={activeId === s.id}
                index={i}
                onClick={() => handleSelect(s.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Service detail panel */}
      <section
        ref={detailRef}
        className="relative py-20 lg:py-28 overflow-hidden"
        style={{ background: "linear-gradient(180deg, hsl(214 26% 6%) 0%, hsl(214 26% 9%) 100%)" }}
      >
        {/* Faint grid texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="container mx-auto px-6 relative z-10">
          <DetailPanel service={activeService} />
        </div>
      </section>

      {/* CTA strip */}
      <section className="border-t border-white/[0.05] py-16 bg-background">
        <div className="container mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="font-heading text-2xl sm:text-3xl font-bold text-foreground mb-4"
          >
            Ready to Start Your Project?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="text-muted-foreground text-sm mb-8 max-w-md mx-auto"
          >
            Let's discuss your goals and build something extraordinary together.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.45 }}
          >
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-foreground text-background text-sm font-semibold hover:opacity-90 transition-opacity duration-200"
            >
              Get in Touch
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;
