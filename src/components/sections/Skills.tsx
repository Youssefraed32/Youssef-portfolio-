import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import AnimateIn from "@/components/ui/AnimateIn";

const skills = [
  "Speaking with confidence and presence",
  "Leading and contributing within a team",
  "Solving problems and thinking under pressure",
  "Understanding digital strategy and how it creates impact",
  "Creating content that connects with people",
  "Communicating clearly and handling real conversations",
  "Adapting to different cultures and environments",
  "Building genuine relationships and strong networks",
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
      className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        <AnimateIn>
          <SectionLabel>Skills</SectionLabel>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <p className="text-[15px] md:text-[16px] font-light text-white/50 leading-relaxed mb-12 max-w-xl">
            Skills shaped through real experiences, different environments, and
            the people I worked with along the way.
          </p>
        </AnimateIn>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 mt-12">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{
                delay: i * 0.07,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex items-center gap-5 py-5 border-b border-white/[0.06]"
            >
              <span className="text-label text-gray-700 w-6 shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-body font-light text-white/80">
                {skill}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
