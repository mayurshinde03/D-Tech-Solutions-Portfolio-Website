import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useCallback } from "react";

const HeroSection = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const cursorParticlesRef = useRef<
    { x: number; y: number; r: number; opacity: number; vx: number; vy: number; life: number }[]
  >([]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const vortexRotation = useTransform(scrollYProgress, [0, 1], [0, 180]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    cursorRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    // Spawn cursor star particles
    for (let i = 0; i < 2; i++) {
      cursorParticlesRef.current.push({
        x: cursorRef.current.x + (Math.random() - 0.5) * 20,
        y: cursorRef.current.y + (Math.random() - 0.5) * 20,
        r: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.6 + 0.3,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        life: 1,
      });
    }
    if (cursorParticlesRef.current.length > 60) {
      cursorParticlesRef.current.splice(0, 10);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;

    // Parallax star layers
    const layers: { stars: { x: number; y: number; r: number; opacity: number }[]; speed: number }[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    };

    const init = () => {
      resize();
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;

      layers.length = 0;
      // Layer 0: distant tiny stars (slow)
      const l0: typeof layers[0]["stars"] = [];
      for (let i = 0; i < 300; i++) {
        l0.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 0.8 + 0.2, opacity: Math.random() * 0.5 + 0.1 });
      }
      layers.push({ stars: l0, speed: 0.02 });

      // Layer 1: mid stars
      const l1: typeof layers[0]["stars"] = [];
      for (let i = 0; i < 150; i++) {
        l1.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.2 + 0.3, opacity: Math.random() * 0.6 + 0.2 });
      }
      layers.push({ stars: l1, speed: 0.08 });

      // Layer 2: close bright stars (faster)
      const l2: typeof layers[0]["stars"] = [];
      for (let i = 0; i < 60; i++) {
        l2.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.8 + 0.5, opacity: Math.random() * 0.8 + 0.2 });
      }
      layers.push({ stars: l2, speed: 0.2 });
    };

    let time = 0;
    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);
      time += 0.004;

      // Nebula clouds
      const cx = w * 0.4;
      const cy = h * 0.45;
      const g1 = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * 0.45);
      g1.addColorStop(0, "rgba(99, 199, 138, 0.05)");
      g1.addColorStop(0.5, "rgba(99, 199, 138, 0.025)");
      g1.addColorStop(1, "transparent");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      const g2 = ctx.createRadialGradient(w * 0.7, h * 0.6, 0, w * 0.7, h * 0.6, w * 0.35);
      g2.addColorStop(0, "rgba(50, 150, 200, 0.04)");
      g2.addColorStop(1, "transparent");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      // Parallax star layers with twinkle
      layers.forEach((layer) => {
        layer.stars.forEach((s) => {
          const twinkle = Math.sin(time * 3 + s.x * 0.01 + s.y * 0.01) * 0.3 + 0.7;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(160, 230, 190, ${s.opacity * twinkle})`;
          ctx.fill();
          s.y -= layer.speed;
          if (s.y < -5) {
            s.y = h + 5;
            s.x = Math.random() * w;
          }
        });
      });

      // Cursor star particles
      const cp = cursorParticlesRef.current;
      for (let i = cp.length - 1; i >= 0; i--) {
        const p = cp[i];
        p.life -= 0.015;
        if (p.life <= 0) { cp.splice(i, 1); continue; }
        p.x += p.vx;
        p.y += p.vy;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(210, 215, 230, ${p.opacity * p.life})`;
        ctx.fill();
      }

      animationId = requestAnimationFrame(draw);
    };

    init();
    draw();
    window.addEventListener("resize", init);
    canvas.addEventListener("mousemove", handleMouseMove);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", init);
      canvas.removeEventListener("mousemove", handleMouseMove);
    };
  }, [handleMouseMove]);

  return (
    <section ref={sectionRef} id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Galaxy vortex - scroll-driven rotation */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          className="relative w-[420px] h-[420px] sm:w-[520px] sm:h-[520px] lg:w-[620px] lg:h-[620px] opacity-25"
          style={{ rotate: vortexRotation }}
        >
          {/* Spiral arms */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border"
              style={{
                inset: `${i * 10}%`,
                borderColor: `rgba(180, 185, 200, ${0.08 - i * 0.01})`,
              }}
              animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
              transition={{ duration: 100 + i * 25, repeat: Infinity, ease: "linear" }}
            />
          ))}
          {/* Star dust particles in the vortex */}
          {[...Array(50)].map((_, i) => {
            const angle = (i / 50) * Math.PI * 2;
            const radius = 15 + (i % 5) * 8 + Math.random() * 5;
            return (
              <motion.div
                key={`vdot-${i}`}
                className="absolute rounded-full bg-foreground/20"
                style={{
                  width: `${1 + Math.random() * 2}px`,
                  height: `${1 + Math.random() * 2}px`,
                  left: `${50 + Math.cos(angle) * radius}%`,
                  top: `${50 + Math.sin(angle) * radius}%`,
                }}
                animate={{ opacity: [0.15, 0.5, 0.15] }}
                transition={{ duration: 3 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 3 }}
              />
            );
          })}
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-heading font-bold tracking-tight leading-[1.1] mb-6">
            <span className="text-foreground text-3xl sm:text-4xl lg:text-5xl block mb-2 uppercase">IT SERVICE & TECHNOLOGY</span>
            <span className="text-primary text-5xl sm:text-6xl lg:text-7xl xl:text-8xl uppercase tracking-wider text-shadow-glow">D TECH SOLUTION</span>
          </h1>
          <p className="text-foreground/90 font-medium text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            We build websites from the ground up, tailored to your specific business requirements. From responsive designs to seamless functionality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-10 py-4 rounded bg-primary text-primary-foreground font-bold tracking-wider text-[14px] uppercase transition-all duration-300 hover:bg-primary/90 hover:scale-[1.02] shadow-lg shadow-primary/20"
            >
              Get Consultant
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;