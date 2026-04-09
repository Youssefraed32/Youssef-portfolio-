import { RoughNotation, RoughNotationGroup } from 'react-rough-notation'
import AnimateIn from '@/components/ui/AnimateIn'

export default function Statement() {
  return (
    <section className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        <AnimateIn>
          <RoughNotationGroup show={true}>
            <blockquote
              className="text-h2 font-light text-white leading-[1.1] tracking-tight max-w-[820px]"
            >
              "I believe in the power of combining business thinking with digital tools
              to create{' '}
              <RoughNotation
                type="highlight"
                color="#c9a96e"
                strokeWidth={1.5}
                animationDuration={1200}
                padding={4}
              >
                real-world impact
              </RoughNotation>
              {' '}— for people, for communities, for the future."
            </blockquote>
          </RoughNotationGroup>
        </AnimateIn>

        <AnimateIn delay={0.15}>
          <p className="text-label text-gray-700 uppercase tracking-[0.2em] mt-10">
            — Youssef Raed
          </p>
        </AnimateIn>
      </div>
    </section>
  )
}
