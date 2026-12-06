"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/** Interactive, "motion-designed" photo composition for the hero. Everything is
 * fully visible by default — motion only enhances:
 *  - mouse parallax: panels tilt/shift toward the cursor with springy 3D depth
 *    (the small tile travels further, reading as closer);
 *  - continuous float (CSS, different phases) + a cinematic Ken Burns zoom that
 *    makes the still photo feel like video.
 * All continuous motion + parallax are disabled under prefers-reduced-motion. */
export function HeroPhotos() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const cfg = { stiffness: 110, damping: 18, mass: 0.4 };
  const sx = useSpring(mx, cfg);
  const sy = useSpring(my, cfg);

  const mainX = useTransform(sx, [-0.5, 0.5], [-18, 18]);
  const mainY = useTransform(sy, [-0.5, 0.5], [-13, 13]);
  const mainRotX = useTransform(sy, [-0.5, 0.5], [6.5, -6.5]);
  const mainRotY = useTransform(sx, [-0.5, 0.5], [-7.5, 7.5]);
  const tileX = useTransform(sx, [-0.5, 0.5], [-36, 36]);
  const tileY = useTransform(sy, [-0.5, 0.5], [-26, 26]);

  function reduced() {
    return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  // Parallax is for a real mouse only. A tap on a touch screen fires synthetic mouse events too,
  // so gate on the pointer type and on a hover-capable fine pointer, not on the width.
  function canHover() {
    return typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }
  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !canHover() || reduced()) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  function reset() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      className="lh-persp relative w-full max-w-[460px] lg:max-w-none"
    >
      {/* Main meal photo — parallax (outer) + float (inner) + Ken Burns (img) */}
      <motion.div
        data-testid="hero-parallax"
        className="relative"
        style={{ x: mainX, y: mainY, rotateX: mainRotX, rotateY: mainRotY, transformStyle: "preserve-3d" }}
      >
        <div className="lh-photo lh-float aspect-[4/5]">
          <img className="lh-kenburns" src="/hero-meal.jpg" width={880} height={1100} fetchPriority="high" decoding="async" alt="Meal-prep boxes with kale, egg, avocado and roasted vegetables" />
          <div className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(to top, #180B05, rgba(24,11,5,.08) 55%, transparent)" }} />
          <span className="absolute bottom-3 left-4 text-[11px] font-semibold" style={{ color: "rgba(255,243,228,.72)" }}>Sample photo</span>
        </div>
      </motion.div>

      {/* Secondary tile — travels further on parallax (reads as closer) */}
      <motion.div
        className="absolute -bottom-6 -right-4 hidden w-32 sm:block lg:-right-4 lg:w-40"
        style={{ x: tileX, y: tileY }}
      >
        <div className="lh-photo lh-float-2">
          <div className="relative aspect-square">
            {/* The tile is hidden below the sm breakpoint (40rem), so phones get a blank pixel and never fetch the photo. */}
            <picture className="block h-full">
              <source media="(min-width: 40rem)" srcSet="/hero-curry.jpg" />
              <img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="Chickpea curry with rice and avocado in a meal-prep box" />
            </picture>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
