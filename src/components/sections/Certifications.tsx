import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import ImagePlaceholder from '@/components/ui/ImagePlaceholder'

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">

        <AnimateIn>
          <SectionLabel>Certifications</SectionLabel>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-[55fr_45fr] gap-12 mt-12 items-start">
          <AnimateIn delay={0.1}>
            <h3 className="text-h3 font-light text-white">
              Media Speaking &amp; Journalism Course
            </h3>
            <p className="text-label text-gray-500 mt-2 uppercase tracking-widest">
              Under the guidance of Wael Habal
            </p>
            <ul className="mt-8 flex flex-col gap-2">
              {[
                'Developed media communication and storytelling skills',
                'Improved confidence in public speaking',
              ].map((point, i) => (
                <li key={i} className="flex gap-3 text-body font-light text-white/65">
                  <span className="text-gray-700 shrink-0">—</span>
                  {point}
                </li>
              ))}
            </ul>
          </AnimateIn>

          <AnimateIn delay={0.2} direction="right">
            <ImagePlaceholder label="Certificate" ratio="4/3" />
          </AnimateIn>
        </div>

      </div>
    </section>
  )
}
