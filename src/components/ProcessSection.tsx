import { motion } from "framer-motion";
import { Search, Target, PenTool, Code, Rocket } from "lucide-react";

const steps = [
  { icon: Search, title: "Discovery", desc: "Deep dive into your goals, audience, and market." },
  { icon: Target, title: "Strategy", desc: "A roadmap aligned with objectives and tech needs." },
  { icon: PenTool, title: "Design", desc: "Intuitive interfaces with pixel-perfect detail." },
  { icon: Code, title: "Development", desc: "Modern tech stacks for performance and scale." },
  { icon: Rocket, title: "Launch", desc: "Testing, optimization, and flawless deployment." },
];

const ProcessSection = () => {
  return (
    <section id="process" className="relative py-24 lg:py-32 section-dark">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Process
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto text-sm">
            A proven workflow that delivers results consistently.
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-px bg-border" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 w-16 h-16 rounded-2xl bg-secondary border border-border flex items-center justify-center mb-5">
                  <step.icon className="w-6 h-6 text-foreground" />
                </div>
                <span className="text-[11px] font-mono text-muted-foreground mb-1">0{i + 1}</span>
                <h3 className="font-heading text-sm font-semibold text-foreground mb-1.5">{step.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed max-w-[180px]">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
