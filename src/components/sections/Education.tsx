import AnimateIn from "@/components/ui/AnimateIn";
import SectionLabel from "@/components/ui/SectionLabel";

const education = [
  {
    school: "International School of Management",
    abbr: "ISM",
    location: "Stuttgart, Germany",
    degree: "Bachelor in International Business Management",
    period: "Current",
    courses: [],
  },
  {
    school: "Dublin Business School",
    abbr: "DBS",
    location: "Dublin, Ireland",
    degree: "Exchange Semester",
    period: "2026",
    courses: [
      " International Management Practice & Leadership ",
      "Digital Marketing",
      "Business Context & Organization",
      "Digital Content Creation",
      "Marketing Essentials",
    ],
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        <AnimateIn>
          <SectionLabel>Education</SectionLabel>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 mt-12">
          {education.map((edu, i) => (
            <AnimateIn key={i} delay={i * 0.12}>
              <div className="border-t border-white/[0.08] pt-8">
                <p className="text-label text-gray-700 uppercase tracking-[0.2em]">
                  {edu.period}
                </p>
                <h3 className="text-h3 font-light text-white mt-3">
                  {edu.school}
                </h3>
                <p className="text-label text-gray-500 uppercase tracking-[0.1em] mt-1">
                  {edu.location}
                </p>
                <p className="text-body font-light text-white/60 mt-5">
                  {edu.degree}
                </p>
                {edu.courses.length > 0 && (
                  <ul className="mt-4 flex flex-col gap-1.5">
                    {edu.courses.map((c, j) => (
                      <li
                        key={j}
                        className="flex gap-3 text-body font-light text-white/50"
                      >
                        <span className="text-gray-700">—</span> {c}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
