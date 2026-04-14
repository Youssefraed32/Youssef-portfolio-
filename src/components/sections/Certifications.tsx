"use client";
import { motion } from "framer-motion";
import AnimateIn from "@/components/ui/AnimateIn";
import SectionLabel from "@/components/ui/SectionLabel";
import FadeImage from "@/components/ui/FadeImage";
import certificate from "@/assets/images/certificate.jpg";
import certificate2 from "@/assets/images/certificate-2.jpg";

const imageVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        <div className="flex items-end justify-between ">
          <AnimateIn>
            <SectionLabel>Certifications</SectionLabel>
          </AnimateIn>
        </div>
        <div className="relative pl-10 md:pl-16">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-white/[0.07]" />

          {/* First certification block */}
          <div className="relative">
            <div className="absolute -left-[2.6rem] md:-left-[4.3rem] top-1.5 w-1.5 h-1.5 rounded-full bg-white/30" />
            <div className="grid grid-cols-1 md:grid-cols-[55fr_45fr] gap-16 items-start">
            {/* Left: info */}
            <div className="flex flex-col gap-8">
              <AnimateIn>
                <h3 className="text-h3 font-light text-white">
                  Media Speaking & Journalism Course
                </h3>
                <div className="mt-4 flex flex-col gap-2">
                  <p className="text-label text-gray-500 uppercase tracking-widest leading-5">
                    Trained under Wael Habal — Media Professional, Arabic Voice of
                    Google Maps, SOVAS Ambassador (2021)
                  </p>
                </div>
              </AnimateIn>

              <AnimateIn delay={0.1}>
                <p className="text-body font-light text-white/70 leading-relaxed">
                  Under the guidance of Wael Habal, I developed my communication
                  and storytelling skills through real practice, not just theory.
                </p>
                <p className="text-body font-light text-white/70 leading-relaxed mt-4">
                  I learned how to speak with clarity, adjust my tone, and deliver
                  messages in different situations, whether structured,
                  spontaneous, or under pressure.
                </p>
              </AnimateIn>

              <AnimateIn delay={0.2}>
                <p className="text-body font-light text-white/70 leading-relaxed">
                  One of the things that stayed with me the most was learning how
                  to adapt my voice depending on the message. Whether it was good
                  news, serious updates, or something more sensitive like an
                  accident, I understood how much tone can change the way people
                  feel and receive what you say.
                </p>
                <p className="text-body font-light text-white/70 leading-relaxed mt-4">
                  Over time, I realized that communication is not just about
                  speaking well. It is about being aware of the moment, respecting
                  the message, and understanding the impact your words can have on
                  others. This experience strengthened my confidence and still
                  shapes the way I communicate today.
                </p>
              </AnimateIn>
            </div>

            {/* Right: certificate image */}
            <div className="flex flex-col gap-4">
              <AnimateIn delay={0.3} direction="right">
                <div className="w-full overflow-hidden">
                  <motion.div
                    variants={imageVariants}
                    initial="rest"
                    whileHover="hover"
                    className="w-full"
                  >
                    <FadeImage
                      src={certificate}
                      alt="Media Speaking & Journalism Course certificate"
                      loading="lazy"
                      className="w-full h-auto block"
                    />
                  </motion.div>
                </div>
              </AnimateIn>
            </div>
          </div>
          </div>

          {/* Second certification block */}
          <div className="relative mt-20">
            <div className="absolute -left-[2.6rem] md:-left-[4.3rem] top-1.5 w-1.5 h-1.5 rounded-full bg-white/30" />
            <div className="grid grid-cols-1 md:grid-cols-[55fr_45fr] gap-16 items-start">
              {/* Left: info */}
              <div className="flex flex-col gap-8">
                <AnimateIn>
                  <h3 className="text-h3 font-light text-white">
                    Visual Storytelling & Media Production
                  </h3>
                  <div className="mt-4 flex flex-col gap-2">
                    <p className="text-label text-gray-500 uppercase tracking-widest leading-5">
                      Guided by Ammar Al-Tarzi
                    </p>
                  </div>
                </AnimateIn>

                <AnimateIn delay={0.1}>
                  <p className="text-body font-light text-white/70 leading-relaxed">
                    Working with Ammar Al-Tarzi felt different from anything I had
                    done before. It was not about speaking or performing. It was
                    about slowing down and really thinking about how a message is
                    built. I started to see how even simple ideas can become
                    powerful when they are structured and presented in the right
                    way.
                  </p>
                  <p className="text-body font-light text-white/70 leading-relaxed mt-4">
                    Through this experience, I learned to look at communication
                    from another angle. Not just through words, but through
                    visuals, details, and the way everything comes together to
                    create meaning.
                  </p>
                </AnimateIn>

                <AnimateIn delay={0.2}>
                  <p className="text-body font-light text-white/70 leading-relaxed">
                    There were moments where I realized that what you show can
                    sometimes say more than what you say. That stayed with me.
                  </p>
                  <p className="text-body font-light text-white/70 leading-relaxed mt-4">
                    It changed the way I approach ideas, and made me more
                    thoughtful about how I present them and how they are
                    understood by others.
                  </p>
                </AnimateIn>
              </div>

              {/* Right: certificate image */}
              <div className="flex flex-col gap-4">
                <AnimateIn delay={0.3} direction="right">
                  <div className="w-full overflow-hidden">
                    <motion.div
                      variants={imageVariants}
                      initial="rest"
                      whileHover="hover"
                      className="w-full"
                    >
                      <FadeImage
                        src={certificate2}
                        alt="Visual Storytelling & Media Production certificate"
                        loading="lazy"
                        className="w-full h-auto block"
                      />
                    </motion.div>
                  </div>
                </AnimateIn>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
