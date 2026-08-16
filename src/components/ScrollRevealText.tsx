import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

interface ScrollRevealTextProps {
  text: string;
  className?: string;
}

interface WordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  isLast: boolean;
}

function Word({ word, progress, range, isLast }: WordProps) {
  const opacity = useTransform(progress, range, [0.28, 1]);
  const x = useTransform(progress, range, [-6, 0]);

  return (
    <motion.span
      style={{ opacity, x }}
      className="inline-block whitespace-pre"
    >
      {word}
      {!isLast && " "}
    </motion.span>
  );
}

/**
 * Ported from the reference template's `.tw-itm-title.tw-itm-anim` effect:
 * GSAP SplitText + ScrollTrigger scrubbed each character's opacity/x from
 * dim -> full as the block scrolled through the viewport. This recreates the
 * same scrub behavior (word-level rather than char-level, for perf) using
 * framer-motion's useScroll/useTransform so it doesn't need GSAP, SplitText,
 * or jQuery as dependencies.
 */
export default function ScrollRevealText({ text, className = "" }: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    // mirrors the original's ScrollTrigger start/end ("top 92%" -> "top 60%")
    offset: ["start 0.92", "start 0.55"],
  });

  const words = text.split(" ");

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, i) => (
        <Word
          key={`${word}-${i}`}
          word={word}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
          isLast={i === words.length - 1}
        />
      ))}
    </p>
  );
}
