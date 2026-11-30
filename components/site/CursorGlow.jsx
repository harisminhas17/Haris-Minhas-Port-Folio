"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export default function CursorGlow() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);

  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);

  const springX = useSpring(x, { stiffness: 45, damping: 20, mass: 0.7 });
  const springY = useSpring(y, { stiffness: 45, damping: 20, mass: 0.7 });

  const glowX = reduce ? x : springX;
  const glowY = reduce ? y : springY;

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    setEnabled(true);

    const onMove = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setActive(true);
    };

    const onLeave = (event) => {
      if (!event.relatedTarget) setActive(false);
    };

    const onBlur = () => setActive(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onBlur);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onBlur);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <motion.div
        style={{ x: glowX, y: glowY }}
        animate={{ opacity: active ? (reduce ? 0.6 : 1) : 0 }}
        transition={{ duration: reduce ? 0.15 : 0.6, ease: "easeOut" }}
        className="absolute left-0 top-0"
      >
        <div
          className="h-[880px] w-[880px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle at center, var(--spotlight) 0%, transparent 62%)",
          }}
        />
      </motion.div>

      <motion.div
        style={{ x, y }}
        animate={{ opacity: active ? (reduce ? 0.4 : 1) : 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="absolute left-0 top-0"
      >
        <div
          className="h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2"
          style={{
            backgroundImage:
              "radial-gradient(var(--line-strong) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            opacity: 0.55,
            WebkitMaskImage:
              "radial-gradient(closest-side, #000 0%, rgba(0,0,0,0.55) 45%, transparent 100%)",
            maskImage:
              "radial-gradient(closest-side, #000 0%, rgba(0,0,0,0.55) 45%, transparent 100%)",
          }}
        />
      </motion.div>
    </div>
  );
}
