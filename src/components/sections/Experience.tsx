'use client'
import { motion } from 'framer-motion'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeImage from '@/components/ui/FadeImage'
import youSafeScreenshots from '@/assets/images/yousafe-websitescreenshots.jpg'
import mediaEvents from '@/assets/images/media-events.jpg'
import thimunConference from '@/assets/images/thimun-conference.jpg'

const imageVariants = {
  rest:  { scale: 1 },
  hover: { scale: 1.05, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

const experiences = [
  {
    year: '2026',
    role: 'Project Founder',
    org: 'YouSafe — Dublin',
    points: [
      'Developed a platform to help people with disabilities navigate Dublin more safely',
      'Focused on accessibility and real user needs',
      'Designed for long-term scalability',
    ],
    // Website screenshot — object-contain so UI is fully visible
    image: { src: youSafeScreenshots, alt: 'YouSafe website screenshots', ratio: '16/9', fit: 'object-contain' },
  },
  {
    year: 'Ongoing',
    role: 'Collaborator',
    org: 'Content Creation & Media (International)',
    points: [
      'Worked with football content creators across multiple countries',
      'Attended major events and matches',
      'Learned content creation and audience engagement',
      'Gained insights into digital media strategy',
    ],
    // Event photo — cover + center, cropping sides is fine
    image: { src: mediaEvents, alt: 'Media & events', ratio: '16/9', fit: 'object-cover object-center' },
  },
  {
    year: 'Ongoing',
    role: 'Independent',
    org: 'International Collaborations & Negotiation',
    points: [
      'Managed English-speaking partnerships',
      'Developed communication and negotiation skills',
      'Built international professional relationships',
    ],
    image: null,
  },
  {
    year: '2023–24',
    role: 'Delegate — Australia & Panama',
    org: 'THIMUN — The Hague & Singapore',
    points: [
      'Participated in Model United Nations conferences',
      'Debated global issues at international level',
      'Strengthened public speaking and diplomacy skills',
    ],
    // Conference photo — cover + top so people/stage show
    image: { src: thimunConference, alt: 'THIMUN conference', ratio: '16/9', fit: 'object-cover object-top' },
  },
]

export default function Experience() {
  return (
    <section id="work" className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">

        <AnimateIn>
          <SectionLabel>Experience</SectionLabel>
        </AnimateIn>

        {/* Timeline */}
        <div className="relative mt-12">
          {/* Vertical line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-white/[0.07]" />

          <div className="flex flex-col gap-20 pl-10 md:pl-16">
            {experiences.map((exp, i) => (
              <AnimateIn key={i} delay={0.05}>
                <article className="relative">
                  {/* Timeline dot */}
                  <div className="absolute -left-[2.6rem] md:-left-[4.3rem] top-1.5
                                  w-1.5 h-1.5 rounded-full bg-white/30" />

                  {/* Year */}
                  <span className="text-label text-gray-700 uppercase tracking-[0.18em] block mb-3">
                    {exp.year}
                  </span>

                  {/* Role + Org */}
                  <h3 className="text-h3 font-light text-white">{exp.role}</h3>
                  <p className="text-label text-gray-500 mt-1 uppercase tracking-[0.1em]">
                    {exp.org}
                  </p>

                  {/* Points */}
                  <ul className="mt-6 flex flex-col gap-2">
                    {exp.points.map((point, j) => (
                      <li key={j} className="flex gap-3 text-body font-light text-white/65">
                        <span className="text-gray-700 mt-1 shrink-0">—</span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  {/* Image */}
                  {exp.image && (
                    <div className="mt-8 max-w-lg">
                      <div
                        className="relative w-full bg-[#141414] border border-white/[0.06] overflow-hidden"
                        style={{ aspectRatio: exp.image.ratio }}
                      >
                        <motion.div
                          variants={imageVariants}
                          initial="rest"
                          whileHover="hover"
                          className="w-full h-full"
                        >
                          <FadeImage
                            src={exp.image.src}
                            alt={exp.image.alt}
                            loading="lazy"
                            className={`w-full h-full ${exp.image.fit}`}
                          />
                        </motion.div>
                      </div>
                    </div>
                  )}
                </article>
              </AnimateIn>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
