import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import galaxyRing from "@/assets/space-circle.png";

// Deterministic pseudo-random generator seeded by index
function seededRandom(seed: number) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

const NUM_PARTICLES = 36;
const particles = Array.from({ length: NUM_PARTICLES }, (_, i) => {
  const angle = (i / NUM_PARTICLES) * Math.PI * 2;
  const radiusVariant = 0.5 + seededRandom(i * 3) * 0.14; // 50-64% of container radius
  const size = 1.2 + seededRandom(i * 7) * 2.2;
  const delay = seededRandom(i * 11) * 5;
  const duration = 3.5 + seededRandom(i * 13) * 4;
  return { angle, radiusVariant, size, delay, duration };
});

const AboutSection = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const stars: { x: number; y: number; r: number; speed: number; opacity: number }[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    };

    const init = () => {
      resize();
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      stars.length = 0;
      for (let i = 0; i < 130; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1 + 0.2,
          speed: Math.random() * 0.12 + 0.02,
          opacity: Math.random() * 0.5 + 0.1,
        });
      }
    };

    let time = 0;
    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);
      time += 0.003;

      // Soft nebula glow on the right side
      const g = ctx.createRadialGradient(w * 0.72, h * 0.45, 0, w * 0.72, h * 0.45, w * 0.38);
      g.addColorStop(0, "rgba(99, 199, 138, 0.05)");
      g.addColorStop(1, "transparent");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      stars.forEach((s) => {
        const twinkle = Math.sin(time * 2.5 + s.x + s.y) * 0.3 + 0.7;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180, 235, 200, ${s.opacity * twinkle})`;
        ctx.fill();
        s.y -= s.speed;
        if (s.y < -3) { s.y = h + 3; s.x = Math.random() * w; }
      });

      animationId = requestAnimationFrame(draw);
    };

    init();
    draw();
    window.addEventListener("resize", init);
    return () => { cancelAnimationFrame(animationId); window.removeEventListener("resize", init); };
  }, []);

  return (
    <section
      id="about"
      className="relative py-24 lg:py-32 overflow-hidden section-dark"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ── LEFT: Text Content ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs tracking-[0.2em] uppercase text-primary font-bold mb-3 block">
              About D Tech Solution
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              We are building a Professional Website.
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-5 text-sm">
              We increase motivation of the employees, by helping them understand long-term goals. It improves the decision-making process at all levels of the organisation.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-10 text-sm">
              Our fusion of design and code is driven by our unwavering passion. Our dedicated team is here to guide you every step of the way. Don't hesitate to reach out if you need any help in finding the perfect solution for you. Your satisfaction is our priority.
            </p>
            <div className="grid grid-cols-3 gap-6">
              {[
                { num: "100+", label: "Projects" },
                { num: "50+", label: "Clients" },
                { num: "4+", label: "Years Experience" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-heading text-2xl lg:text-3xl font-bold text-primary">{stat.num}</div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── RIGHT: Galaxy Ring Visual ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex items-center justify-center"
          >
            {/* Outer ambient glow */}
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                width: "420px",
                height: "420px",
                background: "radial-gradient(circle, rgba(99, 199, 138, 0.08) 0%, rgba(30, 80, 50, 0.04) 55%, transparent 80%)",
                filter: "blur(18px)",
              }}
            />

            {/* Galaxy ring wrapper — rotates slowly */}
            <div className="relative" style={{ width: "340px", height: "340px" }}>

              {/* Soft depth shadow behind the image */}
              <div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  background: "radial-gradient(circle at 48% 52%, rgba(99, 199, 138, 0.18) 0%, transparent 68%)",
                  filter: "blur(28px)",
                  transform: "scale(1.08)",
                }}
              />

              {/* Rotating galaxy image */}
              <motion.img
                src={galaxyRing}
                alt="Galaxy ring cosmic vortex"
                draggable={false}
                className="w-full h-full object-contain select-none"
                style={{
                  filter: "hue-rotate(-97deg) brightness(1.2) contrast(1.1) drop-shadow(0 0 32px rgba(99, 199, 138, 0.18))",
                  mixBlendMode: "screen",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
              />

              {/* Faint star particles orbiting around the galaxy */}
              {particles.map((p, i) => {
                const cx = 50 + Math.cos(p.angle) * (p.radiusVariant * 100);
                const cy = 50 + Math.sin(p.angle) * (p.radiusVariant * 100);
                return (
                  <motion.div
                    key={`gp-${i}`}
                    className="absolute rounded-full"
                    style={{
                      width: `${p.size}px`,
                      height: `${p.size}px`,
                      left: `${cx}%`,
                      top: `${cy}%`,
                      transform: "translate(-50%, -50%)",
                      background: "rgba(180, 240, 200, 0.75)",
                      boxShadow: `0 0 ${p.size * 2.5}px ${p.size}px rgba(99, 199, 138, 0.35)`,
                    }}
                    animate={{
                      opacity: [0.08, 0.55, 0.08],
                      scale: [1, 1.5, 1],
                    }}
                    transition={{
                      duration: p.duration,
                      repeat: Infinity,
                      delay: p.delay,
                      ease: "easeInOut",
                    }}
                  />
                );
              })}

              {/* Inner subtle glow at center */}
              <div
                className="absolute rounded-full pointer-events-none"
                style={{
                  width: "90px",
                  height: "90px",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  background: "radial-gradient(circle, rgba(99, 199, 138, 0.15) 0%, transparent 70%)",
                  filter: "blur(12px)",
                }}
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;