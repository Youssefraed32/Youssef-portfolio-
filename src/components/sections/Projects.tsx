"use client";
import { motion } from "framer-motion";
import AnimateIn from "@/components/ui/AnimateIn";
import SectionLabel from "@/components/ui/SectionLabel";
import FadeImage from "@/components/ui/FadeImage";
import youSafeHomepage from "@/assets/images/yousafe-homepage.jpg";
import youSafeMapView from "@/assets/images/yousafe-mapview.jpg";
import youSafeLocationDetail from "@/assets/images/yousafe-locationdetail.jpg";

const imageVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

// All UI screenshots — object-contain so nothing is cropped
const projectImages = [
  { src: youSafeHomepage, alt: "YouSafe — Homepage", delay: 0 },
  { src: youSafeMapView, alt: "YouSafe — Map view", delay: 0.1 },
  { src: youSafeLocationDetail, alt: "YouSafe — Location detail", delay: 0.2 },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        {/* Header row with large decorative index */}
        <div className="flex items-end justify-between mb-20">
          <AnimateIn>
            <SectionLabel>Projects</SectionLabel>
            <h2 className="text-h2 font-light text-white">Featured work</h2>
          </AnimateIn>
        </div>

        {/* Project: YouSafe */}
        <div className="grid grid-cols-1 md:grid-cols-[55fr_45fr] gap-16 items-start">
          {/* Left: info */}
          <div className="flex flex-col gap-8">
            <AnimateIn>
              <h3 className="text-h3 font-light text-white">YouSafe</h3>
              <div className="mt-4 flex flex-col gap-2">
                <p className="text-label text-gray-500 uppercase tracking-widest">
                  Type — Digital project and platform
                </p>
                <p className="text-label text-gray-500 uppercase tracking-widest leading-5">
                  Objective — Improve accessibility for people with disabilities
                </p>
              </div>
            </AnimateIn>

            <AnimateIn delay={0.1}>
              <p className="text-body font-light text-white/70 leading-relaxed">
                This isn’t just an idea for me, it’s personal. My mother lives
                with a disability, and growing up around that shaped how I see
                the world, the small obstacles, the uncertainty, and the
                strength it takes to deal with them every day.
              </p>
              <p className="text-body font-light text-white/70 leading-relaxed mt-4">
                I built YouSafe to make moving through a city easier and more
                predictable. It highlights accessible routes, key locations, and
                essential places so people can navigate with more confidence.
              </p>
            </AnimateIn>
            <AnimateIn delay={0.2}>
              <p className="text-body font-light text-white/70 leading-relaxed">
                Today, the platform includes over 165 accessible locations
                across Dublin. I’ve also tested it with students to understand
                real usage and improve the experience based on how people
                actually interact with it.
              </p>
              <p className="text-body font-light text-white/70 leading-relaxed mt-4">
                This is just the start. The goal is to expand city by city,
                building something useful, practical, and consistent. For me,
                impact is about steady progress, making everyday life a bit
                easier for the people who need it most.
              </p>
            </AnimateIn>

            <AnimateIn delay={0.3}>
              <a
                href="https://you-safe.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-body font-light text-white
                           border-b border-white/30 pb-px hover:border-white
                           transition-colors duration-300 w-fit"
              >
                you-safe.vercel.app
                <span className="text-gray-500">→</span>
              </a>
            </AnimateIn>
          </div>

          {/* Right: stacked screenshots — natural dimensions, no cropping */}
          <div className="flex flex-col gap-4">
            {projectImages.map(({ src, alt, delay }) => (
              <AnimateIn key={alt} delay={delay} direction="right">
                <div className="w-full overflow-hidden">
                  <motion.div
                    variants={imageVariants}
                    initial="rest"
                    whileHover="hover"
                    className="w-full"
                  >
                    <FadeImage
                      src={src}
                      alt={alt}
                      loading="lazy"
                      className="w-full h-auto block"
                    />
                  </motion.div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
