"use client";
import { motion } from "framer-motion";

const words = ["Youssef", "Raed"];

const nameContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 60, rotateX: -40 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

const tagline =
  "I am not just building projects. I am building connections, experiences, and moments that leave an impact.";
const chars = tagline.split("");

const taglineContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.03, delayChildren: 0.8 },
  },
};

const charVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

const subtitle1 = "International Business Management Student";
const subtitle2 = "Digital Strategy and Leadership";
const subtitleChars1 = subtitle1.split("");
const subtitleChars2 = subtitle2.split("");

const subtitleContainerVariants1 = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.025, delayChildren: 1.4 },
  },
};

const subtitleContainerVariants2 = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.025, delayChildren: 1.8 },
  },
};

const subtitleCharVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  return (
    <section className="relative h-[100dvh] flex flex-col justify-between px-6 md:px-12 max-w-[1100px] mx-auto w-full">
      {/* Main content — vertically centered */}
      <div className="flex flex-col gap-3 md:gap-4 justify-center flex-1 pt-16 md:pt-20 pb-8 md:pb-16">
        {/* Name */}
        <motion.h1
          variants={nameContainerVariants}
          initial="hidden"
          animate="visible"
          className="text-[clamp(52px,8vw,110px)] font-light uppercase tracking-tighter text-white leading-none"
          style={{ perspective: "1000px" }}
        >
          {words.map((word, i) => (
            <span key={i} style={{ overflow: "hidden", display: "block" }}>
              <motion.span
                variants={wordVariants}
                style={{ display: "inline-block" }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        {/* Line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "3rem" }}
          transition={{ delay: 1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="h-px bg-white/30"
        />

        {/* Tagline — character by character */}
        <motion.p
          variants={taglineContainerVariants}
          initial="hidden"
          animate="visible"
          className="text-[clamp(20px,3vw,36px)] font-light text-white leading-snug max-w-2xl"
          aria-label={tagline}
        >
          {chars.map((char, i) => (
            <motion.span
              key={i}
              variants={charVariants}
              style={{ display: "inline-block", whiteSpace: "pre" }}
            >
              {char}
            </motion.span>
          ))}
        </motion.p>

        {/* Subtitle — line by line, character by character */}
        <div className="flex flex-col gap-1 mt-2">
          <motion.p
            variants={subtitleContainerVariants1}
            initial="hidden"
            animate="visible"
            className="text-[clamp(14px,1.8vw,18px)] font-light text-gray-400 leading-relaxed"
            aria-label={subtitle1}
          >
            {subtitleChars1.map((char, i) => (
              <motion.span
                key={i}
                variants={subtitleCharVariants}
                style={{ display: "inline-block", whiteSpace: "pre" }}
              >
                {char}
              </motion.span>
            ))}
          </motion.p>
          <motion.p
            variants={subtitleContainerVariants2}
            initial="hidden"
            animate="visible"
            className="text-[clamp(14px,1.8vw,18px)] font-light text-gray-400 leading-relaxed"
            aria-label={subtitle2}
          >
            {subtitleChars2.map((char, i) => (
              <motion.span
                key={i}
                variants={subtitleCharVariants}
                style={{ display: "inline-block", whiteSpace: "pre" }}
              >
                {char}
              </motion.span>
            ))}
          </motion.p>
        </div>
      </div>

      {/* Bottom row — scroll left, year right */}
      <div className="flex items-center justify-between pb-4 md:pb-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="flex items-center gap-3"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="w-px h-6 bg-white/20"
          />
          <span className="text-[11px] text-gray-700 uppercase tracking-widest">
            Scroll
          </span>
        </motion.div>

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-[11px] tracking-[0.25em] text-gray-700 uppercase"
        >
          2026
        </motion.span>
      </div>
    </section>
  );
}
