"use client";
import { motion } from "framer-motion";
import AnimateIn from "@/components/ui/AnimateIn";
import SectionLabel from "@/components/ui/SectionLabel";
import FadeImage from "@/components/ui/FadeImage";
import personalPhoto from "@/assets/images/personal-photo.jpg";

const imageVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function About() {
  return (
    <section
      id="about"
      className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">

        {/* Label above the grid */}
        <AnimateIn>
          <SectionLabel>About</SectionLabel>
        </AnimateIn>

        {/* Grid starts below the label */}
        <div className="grid grid-cols-1 md:grid-cols-[52fr_48fr] gap-16 md:gap-24 items-start mt-8">

          {/* Left: paragraphs only */}
          <div>
            <AnimateIn delay={0.1}>
              <p className="text-body font-light text-white/75 leading-relaxed">
                I am a 21 year old International Business Management student,
                currently studying at the International School of Management in
                Stuttgart, with an exchange semester at Dublin Business School.
              </p>
            </AnimateIn>

            <AnimateIn delay={0.2}>
              <p className="text-body font-light text-white/75 leading-relaxed mt-6">
                My journey across Belgium, Qatar, Ireland, and Germany shaped
                the way I see the world. It taught me how to adapt, understand
                different perspectives, and build genuine connections with
                people from different backgrounds.
              </p>
            </AnimateIn>

            <AnimateIn delay={0.3}>
              <p className="text-body font-light text-white/75 leading-relaxed mt-6">
                I speak French, English, and Arabic, and I am continuing to
                improve my German. For me, communication goes beyond language.
                It is about clarity, trust, and the ability to connect with
                people in any environment.
              </p>
            </AnimateIn>

            <AnimateIn delay={0.4}>
              <p className="text-body font-light text-white/75 leading-relaxed mt-6">
                What drives me goes beyond academics. I am drawn to situations
                where I can create something meaningful and take responsibility.
                Whether through projects, communication, or real interactions, I
                focus on building experiences that bring people together and
                leave a lasting impression.
              </p>
            </AnimateIn>

            <AnimateIn delay={0.5}>
              <p className="text-body font-light text-white/75 leading-relaxed mt-6">
                Over time, I understood something that stayed with me. People
                may not always remember what you did, but they will remember how
                you made them feel, how you worked with them, and how you
                carried yourself.
              </p>
            </AnimateIn>

            <AnimateIn delay={0.6}>
              <p className="text-body font-light text-white/75 leading-relaxed mt-6">
                That is the standard I hold myself to in every environment I
                step into.
              </p>
            </AnimateIn>
          </div>

          {/* Right: Image */}
          <AnimateIn delay={0.2} direction="right">
            <div className="w-full overflow-hidden">
              <motion.div
                variants={imageVariants}
                initial="rest"
                whileHover="hover"
                className="w-full"
              >
                <FadeImage
                  src={personalPhoto}
                  alt="Youssef Raed"
                  loading="lazy"
                  className="w-full h-auto block"
                />
              </motion.div>
            </div>
          </AnimateIn>

        </div>
      </div>
    </section>
  );
}
