"use client";
import { motion } from "framer-motion";
import AnimateIn from "@/components/ui/AnimateIn";
import SectionLabel from "@/components/ui/SectionLabel";
import FadeImage from "@/components/ui/FadeImage";
import youSafeScreenshots from "@/assets/images/yousafe-websitescreenshots.jpg";
import mediaEvents from "@/assets/images/media-events.jpg";
import mediaEvents2 from "@/assets/images/media-events-2.jpg";
import thimunConference from "@/assets/images/thimun-conference.jpg";
import thimunConference2 from "@/assets/images/thimun-conference-2.jpg";
import mediaEvents3 from "@/assets/images/media-events-3.jpg";
import mediaEvents4 from "@/assets/images/media-events-4.jpg";
import mediaEvents5 from "@/assets/images/media-events-5.jpg";

const imageVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const experiences = [
  {
    year: "2026",
    role: "Project Founder",
    org: "YouSafe — Dublin",
    points: [
      "Developed it based on real needs, with feedback from people who tested it",
      "Mapped more than 165 accessible locations, focusing on everyday usability",
      "Built with a long-term vision to expand across cities in Ireland",
      "This project is personal to me. Growing up with my mother shaped the way I see these challenges and drove me to create something that can genuinely make daily life easier for others",
    ],
    image: { src: youSafeScreenshots, alt: "YouSafe website screenshots" },
    images: null,
  },
  {
    year: "2023",
    role: "Collaborator",
    org: "Content Creation & Media (International)",
    points: [
      "Travelled across multiple countries and attended different events, building real connections with people along the way",
      "Learned how to engage people, create ideas that can go viral, and understand how social media actually works",
      "Learned to adapt to different places and people, becoming comfortable in new environments and finding ways to connect wherever I go",
    ],
    image: null,
    images: [
      { src: mediaEvents, alt: "Media and events" },
      { src: mediaEvents2, alt: "Media and events" },
    ],
  },
  {
    year: "2023",
    role: "Collaborator",
    org: "Leadership through connection",
    points: [
      "Among all the events I attended across Europe and Qatar, this is the one that stayed with me",
      "I joined a football summer camp with Ferjani Safi to make the last day special for the kids, but it became much more than that",
      "From the moment we arrived, the welcome felt warm and genuine, like we were not just visitors, but part of something real",
      "With the kids, the connection happened naturally, through simple moments, conversations, and laughter",
      "There was a kind of trust and energy in those moments that you simply cannot fake",
      "That day made me realize that leadership is not about doing the most, but about how you show up, how you treat people, and what you leave behind",
    ],
    image: null,
    images: [
      { src: mediaEvents3, alt: "Media and events" },
      // { src: mediaEvents4, alt: "Media and events" },
    ],
  },
  {
    year: "Continuously Evolving",
    role: "Building Connections Across Borders",
    org: "International Collaborations & Negotiation",
    points: [
      "Managed English-speaking partnerships across different environments, learning how to build trust with people I had never met before",
      "Faced real conversations where I had to listen carefully, adapt, and understand different points of view to move things forward",
      "Developed my communication and negotiation skills through experience, not just theory, by being in situations where every word and reaction mattered",
      "Built relationships with people from different backgrounds, learning how to connect beyond language and find common ground",
      "Over time, I understood that communication is not just about speaking well. It is about understanding people, reading the moment, and creating a sense of trust",
      "These experiences showed me that strong relationships are not built quickly. They are built through consistency, respect, and the ability to truly understand the person in front of you",
    ],
    image: null,
    images: null,
  },
  {
    year: "2018 & 2020",
    role: "Delegate — Australia & Panama",
    org: "THIMUN — The Hague & Singapore",
    points: [
      "Represented different countries in Model United Nations conferences, stepping into discussions on real global issues and learning how to express ideas with clarity",
      "Took part in debates where I had to think on the spot, listen carefully to others, and respond in front of people from different backgrounds",
      "Learned to speak in front of large audiences, presenting and defending ideas in a room full of delegates, which pushed me to grow in confidence and presence",
      "Experienced first-hand that diplomacy is not only about speaking, but about understanding others, respecting different perspectives, and finding common ground",
      "Over time, I realized that being heard is not about speaking the most, but about knowing when to speak, how to express your ideas, and how to carry yourself with confidence",
      "This experience showed me that leadership in international environments is not about having all the answers, but about how you think, how you communicate, and how you bring people together",
    ],
    image: null,
    images: [
      { src: thimunConference, alt: "THIMUN conference" },
      { src: thimunConference2, alt: "THIMUN conference" },
    ],
  },
  {
    year: "2017",
    role: "Growth Through Challenge",
    org: "Experience Highlight — Jahorina Cam",
    points: [
      "In the summer of 2018, basketball was more than a sport for me, it was something I cared about deeply, which pushed me to join a camp in Jahorina, Bosnia",
      "From the start, I knew it would be different, a new country, the mountains, and an environment far from everything I was used to",
      "The days were tough, we walked more than 16 kilometers every morning, lived in a small motel with very little comfort, and had to adapt quickly",
      "The food was local and limited, with very little variety, which made the experience even more challenging",
      "We only had our phones for 30 minutes a day, which meant we had to be fully present and connect with everyone around us",
      "On the court, we competed with players who had been playing basketball for years, and at times, it felt overwhelming",
      "At the beginning, it was hard, but I knew I had to go through it",
      "Day by day, something started to change, I kept showing up, even when I was tired, and slowly I began to find my rhythm",
      "I started opening up, connecting with others, and building real friendships through shared struggles and moments",
      "In that environment, I understood that leadership is not about being the loudest, but about staying present, pushing through, and being there for others",
      "By the end, I was not the same person, I had grown mentally and physically, and found my place in something that once felt unfamiliar",
      "That experience stayed with me, it showed me that leadership is not about comfort, but about how you respond when things are hard and how you keep moving forward",
    ],

    image: null,
    images: [{ src: mediaEvents5, alt: "Media and events" }],
  },
];

export default function Experience() {
  return (
    <section
      id="work"
      className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]"
    >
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
                  <div
                    className="absolute -left-[2.6rem] md:-left-[4.3rem] top-1.5
                                  w-1.5 h-1.5 rounded-full bg-white/30"
                  />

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
                      <li
                        key={j}
                        className="flex gap-3 text-body font-light text-white/65"
                      >
                        <span className="text-gray-700 mt-1 shrink-0">—</span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  {/* Single image */}
                  {exp.image && (
                    <div className="mt-8 max-w-lg">
                      <div className="w-full overflow-hidden">
                        <motion.div
                          variants={imageVariants}
                          initial="rest"
                          whileHover="hover"
                          className="w-full"
                        >
                          <FadeImage
                            src={exp.image.src}
                            alt={exp.image.alt}
                            loading="lazy"
                            className="w-full h-auto block"
                          />
                        </motion.div>
                      </div>
                    </div>
                  )}

                  {/* Two images side by side */}
                  {exp.images && (
                    <div className="grid grid-cols-2 gap-3 mt-6 items-stretch">
                      {exp.images.map(({ src, alt }, j) => (
                        <motion.div
                          key={j}
                          variants={imageVariants}
                          initial="rest"
                          whileHover="hover"
                          className="overflow-hidden h-full"
                        >
                          <img
                            src={src}
                            alt={alt}
                            loading="lazy"
                            className="w-full h-full object-cover object-center"
                          />
                        </motion.div>
                      ))}
                    </div>
                  )}
                </article>
              </AnimateIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
