import { useRef, useState, useEffect } from 'react'
import { useInView } from 'framer-motion'
import { RoughNotation } from 'react-rough-notation'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import ImagePlaceholder from '@/components/ui/ImagePlaceholder'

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
    image: { label: 'YouSafe website screenshots', ratio: '16/9' },
    current: true,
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
    image: { label: 'Media & events', ratio: '16/9' },
    current: false,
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
    current: false,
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
    image: { label: 'THIMUN conference', ratio: '16/9' },
    current: false,
  },
]

function CurrentRoleTitle({ role }: { role: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (inView) setShow(true)
  }, [inView])

  return (
    <h3 ref={ref} className="text-h3 font-light text-white">
      <RoughNotation
        type="bracket"
        show={show}
        color="#c9a96e"
        strokeWidth={1.2}
        padding={6}
        animationDuration={1500}
        brackets={['left', 'right']}
      >
        {role}
      </RoughNotation>
    </h3>
  )
}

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
                  {exp.current
                    ? <CurrentRoleTitle role={exp.role} />
                    : <h3 className="text-h3 font-light text-white">{exp.role}</h3>
                  }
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
                      <ImagePlaceholder label={exp.image.label} ratio={exp.image.ratio} />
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
