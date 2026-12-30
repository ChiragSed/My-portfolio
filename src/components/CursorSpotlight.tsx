"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CursorSpotlight() {
  const [enabled, setEnabled] = useState(false);
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const smoothX = useSpring(mouseX, { damping: 28, stiffness: 220, mass: 0.5 });
  const smoothY = useSpring(mouseY, { damping: 28, stiffness: 220, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 280);
      mouseY.set(e.clientY - 280);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: smoothX, y: smoothY }}
      className="pointer-events-none fixed top-0 left-0 z-30 h-[560px] w-[560px] rounded-full opacity-55 dark:opacity-45 blur-3xl bg-[radial-gradient(circle,rgba(99,102,241,0.16)_0%,rgba(6,182,212,0.1)_38%,transparent_70%)]"
    />
  );
}
