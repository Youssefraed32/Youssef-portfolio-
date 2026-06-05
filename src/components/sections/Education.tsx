"use client";

import { useState, useEffect } from "react";
import AnimateIn from "@/components/ui/AnimateIn";
import SectionLabel from "@/components/ui/SectionLabel";
import { supabase } from "@/lib/supabase";
import type { EducationRow } from "@/types";

function derivePeriod(
  start_year: number | null,
  end_year: number | null,
): string {
  if (!start_year) return "Current";
  if (start_year === end_year) return String(end_year);
  return `${start_year}–${end_year}`;
}

export default function Education() {
  const [education, setEducation] = useState<EducationRow[] | null>(null);

  useEffect(() => {
    supabase
      .from("education")
      .select("*")
      .order("display_order", { ascending: true })
      .then(({ data, error }) => {
        if (error) {
          console.error(error);
          return;
        }

        setEducation(data);
      });
  }, []);

  if (!education) return null;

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
          {education.map((edu, i) => {
            const period = derivePeriod(edu.start_year, edu.end_year);

            const courses = edu.field?.includes(",")
              ? edu.field
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean)
              : [];

            return (
              <AnimateIn key={edu.id} delay={i * 0.12}>
                <div className="border-t border-white/[0.08] pt-8">
                  <p className="text-label text-gray-700 uppercase tracking-[0.2em]">
                    {period}
                  </p>

                  <h3 className="text-h3 font-light text-white mt-3">
                    {edu.institution}
                  </h3>

                  {edu.location && (
                    <p className="text-label text-gray-500 uppercase tracking-[0.1em] mt-1">
                      {edu.location}
                    </p>
                  )}

                  <p className="text-body font-light text-white/60 mt-5">
                    {edu.degree}
                  </p>

                  {courses.length > 0 && (
                    <ul className="mt-4 flex flex-col gap-1.5">
                      {courses.map((course, j) => (
                        <li
                          key={j}
                          className="flex gap-3 text-body font-light text-white/50"
                        >
                          <span className="text-gray-700">—</span>
                          {course}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </AnimateIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
