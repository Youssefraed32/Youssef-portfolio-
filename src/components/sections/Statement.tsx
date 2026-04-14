import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'

export default function Statement() {
  return (
    <section className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        <div className="max-w-[820px]">
          <AnimateIn>
            <SectionLabel>Statement</SectionLabel>
          </AnimateIn>

          <AnimateIn delay={0.1}>
            <p className="text-h2 font-light text-white leading-tight tracking-tight">
              "I want to create something people carry with them, something that stays with them and echoes even after everything else fades"
            </p>
          </AnimateIn>

          <AnimateIn delay={0.2}>
            <p className="text-body font-light text-gray-500 mt-6">
              Driven to create impact through business thinking, digital strategy, and real-world execution
            </p>
          </AnimateIn>
        </div>
      </div>
    </section>
  )
}
