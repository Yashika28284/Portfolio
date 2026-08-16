import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePortfolio } from "../hooks/usePortfolio";
import SocialLinks from "./SocialLinks";

export default function HeroSection() {
  const { profile } = usePortfolio();
  const sectionRef = useRef<HTMLElement>(null);

  // cursor-follow parallax for the avatar — small offset, springed so it trails smoothly
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 120, damping: 18, mass: 0.6 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 18, mass: 0.6 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const relX = (e.clientX - cx) / (rect.width / 2);
      const relY = (e.clientY - cy) / (rect.height / 2);
      const MAX_OFFSET = 16; // px — "a little bit", not a full drag
      rawX.set(Math.max(-1, Math.min(1, relX)) * MAX_OFFSET);
      rawY.set(Math.max(-1, Math.min(1, relY)) * MAX_OFFSET);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [rawX, rawY]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative grid min-h-screen grid-rows-[auto_1fr_auto_auto] overflow-hidden px-6 pt-28 pb-12 md:px-10"
    >
      {/* ambient accent glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[120px]"
        style={{ background: "linear-gradient(120deg, #a855f7, #ec4899, #f97316)" }}
      />

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="row-start-1 text-center text-xs font-medium tracking-[0.3em] text-[var(--color-muted)]"
      >
        {profile.role.toUpperCase()}
      </motion.p>

      <div className="relative row-start-2 flex flex-col items-center justify-center">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="hero-heading select-none whitespace-nowrap text-center font-semibold leading-none"
          style={{ fontSize: "clamp(2rem, 10vw, 12rem)" }}
        >
          Hi, I'm {profile.shortName}
        </motion.h1>

        {/* avatar sits below the headline, in normal flow — no overlap with the text.
            It still nudges toward the cursor via the spring below. */}
        <motion.img
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          style={{ x: springX, y: springY }}
          src={profile.avatarSvg}
          alt={profile.name}
          className="mt-2 h-[30vw] max-h-[260px] min-h-[150px] w-auto drop-shadow-[0_20px_60px_rgba(168,85,247,0.25)] md:h-[20vw]"
        />
      </div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="row-start-3 mx-auto mt-6 max-w-md text-center text-sm text-[var(--color-muted)] md:text-base"
      >
        {profile.tagline}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="row-start-4 mt-6 flex justify-center"
      >
        <SocialLinks social={profile.social} />
      </motion.div>
    </section>
  );
}
