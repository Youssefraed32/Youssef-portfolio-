# Youssef Raed — Digital Portfolio
## Claude Code Build Spec v2 (Next.js 16 · TypeScript · Tailwind · Framer Motion)

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v3 |
| Animations | Framer Motion v11 |
| Font | `next/font/google` — Inter (300, 400, 500, 600) |
| Deployment | Vercel (static export optional) |

---

## Project setup

```bash
npx create-next-app@16 youssef-portfolio \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*"

cd youssef-portfolio
npm install framer-motion
```

> **Note:** `create-next-app@16` pins the project to Next.js 16. Alternatively run `npx create-next-app@latest` and verify `next` is `^16.x` in `package.json` after install.

`next.config.ts`:
```ts
const nextConfig = {
  output: 'export',   // static export for Vercel/Netlify
  images: { unoptimized: true },
};
export default nextConfig;
```

---

## Tailwind config — `tailwind.config.ts`

```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      colors: {
        black: '#0a0a0a',
        white: '#f5f5f0',
        'gray-dim':    '#1a1a1a',
        'gray-border': 'rgba(255,255,255,0.08)',
        'gray-100':    '#e8e8e3',
        'gray-300':    '#b0b0aa',
        'gray-500':    '#6e6e68',
        'gray-700':    '#3a3a36',
      },
      fontSize: {
        hero:  ['clamp(44px,9vw,120px)',  { lineHeight: '0.95', letterSpacing: '-0.03em' }],
        h2:    ['clamp(28px,4vw,64px)',   { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        h3:    ['clamp(18px,2.5vw,26px)', { lineHeight: '1.3'  }],
        body:  ['clamp(15px,1.5vw,17px)', { lineHeight: '1.75' }],
        label: ['13px',                   { lineHeight: '1',    letterSpacing: '0.18em'  }],
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
export default config
```

---

## File structure

```
src/
├── app/
│   ├── layout.tsx          ← font + metadata setup
│   ├── page.tsx            ← assembles all sections
│   └── globals.css         ← base resets + scrollbar styling
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Statement.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Education.tsx
│   │   ├── Skills.tsx
│   │   ├── Certifications.tsx
│   │   └── Contact.tsx
│   └── ui/
│       ├── SectionLabel.tsx
│       ├── ImagePlaceholder.tsx
│       ├── AnimateIn.tsx       ← reusable scroll-trigger wrapper
│       └── MagneticButton.tsx  ← cursor-following button effect
├── lib/
│   └── data.ts             ← all content as typed constants
└── types/
    └── index.ts
```

---

## `globals.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body {
    background-color: #0a0a0a;
    color: #f5f5f0;
    -webkit-font-smoothing: antialiased;
  }
  ::selection { background: #f5f5f0; color: #0a0a0a; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: #0a0a0a; }
  ::-webkit-scrollbar-thumb { background: #3a3a36; }
}
```

---

## `app/layout.tsx`

```tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Youssef Raed — Portfolio',
  description: 'Business Management Student. Digital Marketing & Leadership.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans bg-black text-white antialiased">
        {children}
      </body>
    </html>
  )
}
```

---

## `app/page.tsx`

```tsx
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Statement from '@/components/sections/Statement'
import Projects from '@/components/sections/Projects'
import Experience from '@/components/sections/Experience'
import Education from '@/components/sections/Education'
import Skills from '@/components/sections/Skills'
import Certifications from '@/components/sections/Certifications'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Statement />
        <Projects />
        <Experience />
        <Education />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
```

---

## Reusable component: `AnimateIn.tsx`

This is the core scroll-animation wrapper used everywhere. Wrap any element in `<AnimateIn>` to get a fade-up entrance on scroll.

```tsx
'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface AnimateInProps {
  children: React.ReactNode
  delay?: number
  className?: string
  direction?: 'up' | 'left' | 'right' | 'none'
}

export default function AnimateIn({
  children,
  delay = 0,
  className,
  direction = 'up',
}: AnimateInProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const variants = {
    hidden: {
      opacity: 0,
      y: direction === 'up' ? 30 : 0,
      x: direction === 'left' ? -30 : direction === 'right' ? 30 : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: 0.8,
        delay,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  )
}
```

---

## Reusable component: `SectionLabel.tsx`

Used at the top of every section.

```tsx
export default function SectionLabel({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-4 mb-12">
      <span className="text-label uppercase tracking-[0.18em] text-gray-500 font-light">
        {children}
      </span>
      <div className="h-px w-8 bg-white/20" />
    </div>
  )
}
```

---

## Reusable component: `ImagePlaceholder.tsx`

```tsx
interface ImagePlaceholderProps {
  label?: string
  ratio?: string  // e.g. "4/3", "16/9", "3/4"
  className?: string
}

export default function ImagePlaceholder({
  label = 'Photo',
  ratio = '4/3',
  className = '',
}: ImagePlaceholderProps) {
  return (
    <div
      className={`relative w-full bg-[#141414] border border-white/[0.06] 
                  flex items-center justify-center overflow-hidden ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <span className="text-label tracking-widest text-white/20 uppercase">
        {label}
      </span>
    </div>
  )
}
```

---

## Component: `Navbar.tsx`

```tsx
'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

const links = [
  { label: 'About',    href: '#about'    },
  { label: 'Projects', href: '#projects' },
  { label: 'Work',     href: '#work'     },
  { label: 'Contact',  href: '#contact'  },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
          ${scrolled
            ? 'backdrop-blur-md bg-black/80 border-b border-white/[0.06]'
            : 'bg-transparent'
          }`}
      >
        <div className="max-w-[1100px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          {/* Monogram */}
          <Link
            href="/"
            className="text-label font-medium tracking-[0.15em] uppercase text-white/90 hover:text-white transition-colors"
          >
            YR
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-10">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-label uppercase tracking-[0.12em] text-gray-500 
                             hover:text-white transition-colors duration-300 font-light"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <motion.span
              animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 7 : 0 }}
              className="block w-5 h-px bg-white origin-center transition-all"
            />
            <motion.span
              animate={{ opacity: menuOpen ? 0 : 1 }}
              className="block w-5 h-px bg-white"
            />
            <motion.span
              animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -7 : 0 }}
              className="block w-5 h-px bg-white origin-center"
            />
          </button>
        </div>
      </nav>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center gap-10"
          >
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-h2 font-light tracking-tight text-white hover:text-gray-300 transition-colors"
              >
                {l.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
```

---

## Section: `Hero.tsx`

```tsx
'use client'
import { motion } from 'framer-motion'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
}
const item = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero() {
  return (
    <section className="relative h-[100dvh] flex flex-col justify-center items-start
                        max-w-[1100px] mx-auto px-6 md:px-12">
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-5"
      >
        {/* Name */}
        <motion.h1
          variants={item}
          className="text-hero font-light uppercase tracking-tighter text-white leading-none"
        >
          Youssef<br />Raed
        </motion.h1>

        {/* Rule */}
        <motion.div variants={item} className="w-12 h-px bg-white/30" />

        {/* Subtitle */}
        <motion.p variants={item} className="text-h3 font-light text-gray-300 leading-snug">
          Business Management Student<br />
          Digital Marketing & Leadership
        </motion.p>

        {/* Tagline */}
        <motion.p
          variants={item}
          className="text-body font-light text-gray-500 max-w-[440px] leading-relaxed"
        >
          From ideas to impact — building projects that create real-world value.
        </motion.p>
      </motion.div>

      {/* Year — bottom right */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-10 right-6 md:right-12 text-label tracking-[0.25em] text-gray-700 uppercase"
      >
        2026
      </motion.span>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-10 left-6 md:left-12 flex items-center gap-3"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-px h-8 bg-white/20"
        />
        <span className="text-label text-gray-700 uppercase tracking-widest">Scroll</span>
      </motion.div>
    </section>
  )
}
```

---

## Section: `About.tsx`

```tsx
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import ImagePlaceholder from '@/components/ui/ImagePlaceholder'

export default function About() {
  return (
    <section id="about" className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-[52fr_48fr] gap-16 md:gap-24 items-start">

          {/* Text */}
          <div>
            <AnimateIn>
              <SectionLabel>About</SectionLabel>
            </AnimateIn>

            <AnimateIn delay={0.1}>
              <p className="text-body font-light text-white/75 leading-relaxed">
                I am a 22-year-old Business Management student currently studying at the
                International School of Management in Stuttgart, with an academic exchange
                semester at Dublin Business School.
              </p>
            </AnimateIn>

            <AnimateIn delay={0.2}>
              <p className="text-body font-light text-white/75 leading-relaxed mt-6">
                Having lived across Belgium, Qatar, Ireland, and Germany, I have developed
                a strong international mindset and the ability to adapt to different
                environments, cultures, and challenges.
              </p>
            </AnimateIn>

            <AnimateIn delay={0.3}>
              <p className="text-body font-light text-white/75 leading-relaxed mt-6">
                I speak French, English, Arabic, and have a basic level in German.
                My journey is driven by curiosity, ambition, and the desire to create
                meaningful impact.
              </p>
            </AnimateIn>
          </div>

          {/* Image */}
          <AnimateIn delay={0.2} direction="right">
            <ImagePlaceholder label="Personal photo" ratio="3/4" />
          </AnimateIn>

        </div>
      </div>
    </section>
  )
}
```

---

## Section: `Projects.tsx`

This is the most visually bold section. Use a large background index number, staggered image reveals, and hover zoom on images.

```tsx
'use client'
import { motion } from 'framer-motion'
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'
import ImagePlaceholder from '@/components/ui/ImagePlaceholder'

export default function Projects() {
  return (
    <section id="projects" className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">

        {/* Header row with large decorative index */}
        <div className="flex items-end justify-between mb-20">
          <AnimateIn>
            <SectionLabel>Projects</SectionLabel>
            <h2 className="text-h2 font-light text-white">Featured work</h2>
          </AnimateIn>
          <AnimateIn delay={0.1} direction="right">
            <span className="text-[clamp(80px,14vw,180px)] font-light text-white/[0.04] leading-none select-none">
              01
            </span>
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
                  Type — Digital Project / Website
                </p>
                <p className="text-label text-gray-500 uppercase tracking-widest">
                  Goal — Improve accessibility for people with disabilities
                </p>
              </div>
            </AnimateIn>

            <AnimateIn delay={0.1}>
              <p className="text-body font-light text-white/70 leading-relaxed">
                YouSafe helps individuals navigate cities more safely by identifying accessible
                routes and locations. The project is based on real experiences and focuses on
                practical, user-centered solutions.
              </p>
              <p className="text-body font-light text-white/70 leading-relaxed mt-4">
                It represents a vision of using business and digital tools to create meaningful
                social impact.
              </p>
            </AnimateIn>

            <AnimateIn delay={0.2}>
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

          {/* Right: stacked image placeholders */}
          <div className="flex flex-col gap-4">
            {[
              { ratio: '16/10', label: 'YouSafe — Homepage', delay: 0    },
              { ratio: '16/10', label: 'YouSafe — Map view', delay: 0.1  },
              { ratio: '16/10', label: 'YouSafe — Location detail', delay: 0.2 },
            ].map(({ ratio, label, delay }) => (
              <AnimateIn key={label} delay={delay} direction="right">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ImagePlaceholder ratio={ratio} label={label} />
                </motion.div>
              </AnimateIn>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
```

---

## Section: `Experience.tsx`

Vertical timeline. Each entry reveals on scroll.

```tsx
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
    image: { label: 'THIMUN conference', ratio: '16/9' },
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
```

---

## Section: `Education.tsx`

```tsx
import AnimateIn from '@/components/ui/AnimateIn'
import SectionLabel from '@/components/ui/SectionLabel'

const education = [
  {
    school: 'International School of Management',
    abbr: 'ISM',
    location: 'Stuttgart, Germany',
    degree: 'Bachelor in Business Management',
    period: 'Current',
    courses: [],
  },
  {
    school: 'Dublin Business School',
    abbr: 'DBS',
    location: 'Dublin, Ireland',
    degree: 'Exchange Semester',
    period: '2026',
    courses: ['Digital Marketing', 'Business Organization & Leadership'],
  },
]

export default function Education() {
  return (
    <section id="education" className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">

        <AnimateIn>
          <SectionLabel>Education</SectionLabel>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 mt-12">
          {education.map((edu, i) => (
            <AnimateIn key={i} delay={i * 0.12}>
              <div className="border-t border-white/[0.08] pt-8">
                <p className="text-label text-gray-700 uppercase tracking-[0.2em]">{edu.period}</p>
                <h3 className="text-h3 font-light text-white mt-3">{edu.school}</h3>
                <p className="text-label text-gray-500 uppercase tracking-[0.1em] mt-1">{edu.location}</p>
                <p className="text-body font-light text-white/60 mt-5">{edu.degree}</p>
                {edu.courses.length > 0 && (
                  <ul className="mt-4 flex flex-col gap-1.5">
                    {edu.courses.map((c, j) => (
                      <li key={j} className="flex gap-3 text-body font-light text-white/50">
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
  )
}
```

---

## Section: `Skills.tsx`

```tsx
'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionLabel from '@/components/ui/SectionLabel'
import AnimateIn from '@/components/ui/AnimateIn'

const skills = [
  'Public Speaking & Presentation',
  'Leadership & Teamwork',
  'Problem Solving & Critical Thinking',
  'Digital Marketing Fundamentals',
  'Content Creation & Social Media Strategy',
  'Negotiation & Communication',
  'Cross-Cultural Adaptability',
  'Networking & Relationship Building',
]

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">

        <AnimateIn>
          <SectionLabel>Skills</SectionLabel>
        </AnimateIn>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 mt-12">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-5 py-5 border-b border-white/[0.06]"
            >
              <span className="text-label text-gray-700 w-6 shrink-0">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-body font-light text-white/80">{skill}</span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
```

---

## Section: `Certifications.tsx`

```tsx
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
              Media Speaking & Journalism Course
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
```

---

## Section: `Contact.tsx` (CTA + Footer combined)

```tsx
'use client'
import { motion } from 'framer-motion'
import AnimateIn from '@/components/ui/AnimateIn'

export default function Contact() {
  return (
    <section id="contact" className="py-[clamp(80px,12vw,160px)] border-t border-white/[0.06]">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">

        {/* CTA */}
        <div className="flex flex-col items-start gap-10 md:gap-12">
          <AnimateIn>
            <h2 className="text-h2 font-light text-white uppercase tracking-tighter leading-none">
              Let's work<br />together
            </h2>
          </AnimateIn>

          <AnimateIn delay={0.1}>
            <p className="text-body font-light text-gray-500 max-w-[480px] leading-relaxed">
              Open to new opportunities, collaborations, and projects that combine business,
              digital innovation, and real-world impact.
            </p>
            <p className="text-label text-gray-700 uppercase tracking-[0.18em] mt-4">
              Consulting · Digital Marketing · Strategy & Business Development
            </p>
          </AnimateIn>

          <AnimateIn delay={0.2}>
            <motion.a
              href="mailto:youssefraed32@gmail.com"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="inline-block px-8 py-4 border border-white/30 text-label 
                         uppercase tracking-[0.18em] text-white 
                         hover:bg-white hover:text-black transition-colors duration-300"
            >
              Get in touch →
            </motion.a>
          </AnimateIn>
        </div>

        {/* Contact details */}
        <AnimateIn delay={0.3}>
          <div className="mt-20 pt-10 border-t border-white/[0.06] flex flex-col md:flex-row 
                          md:items-center justify-between gap-4">
            <p className="text-label text-gray-700 uppercase tracking-[0.2em]">YR</p>
            <div className="flex flex-col md:flex-row gap-4 md:gap-8">
              <a
                href="mailto:youssefraed32@gmail.com"
                className="text-label text-gray-500 hover:text-white transition-colors"
              >
                youssefraed32@gmail.com
              </a>
              <a
                href="tel:+97433311960"
                className="text-label text-gray-500 hover:text-white transition-colors"
              >
                +974 3331 1960
              </a>
            </div>
            <p className="text-label text-gray-700">© 2026 Youssef Raed</p>
          </div>
        </AnimateIn>

      </div>
    </section>
  )
}
```

---

## Framer Motion — cool effects to add

### 1. Cursor glow effect (optional, desktop only)
In `layout.tsx`, add a custom cursor dot that follows the mouse with spring physics:

```tsx
// components/ui/CursorGlow.tsx
'use client'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect } from 'react'

export default function CursorGlow() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 150, damping: 20 })
  const springY = useSpring(y, { stiffness: 150, damping: 20 })

  useEffect(() => {
    const move = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY) }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [x, y])

  return (
    <motion.div
      style={{ left: springX, top: springY }}
      className="pointer-events-none fixed z-[9999] -translate-x-1/2 -translate-y-1/2
                 w-4 h-4 rounded-full border border-white/40 hidden md:block"
    />
  )
}
```

### 2. Text scramble on hero name (optional)
Use a `useEffect` with `requestAnimationFrame` to cycle through random characters before settling on the real name. There are lightweight libs for this — `react-scramble` or a 30-line custom hook.

### 3. Page transition (optional)
Wrap `<main>` in:
```tsx
<motion.main
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
>
```

### 4. Hover on timeline items
```tsx
<motion.article
  whileHover={{ x: 8 }}
  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
>
```

---

## Responsive rules summary

| Element | Mobile | Tablet (≥768px) | Desktop (≥1100px) |
|---|---|---|---|
| Nav | Hamburger → fullscreen overlay | Full links | Full links |
| Hero | Left-aligned, smaller font | Same | Max-width container |
| About | Stack (text → image) | 2-column | 2-column |
| Projects | Stack (text → images) | 2-column | 2-column |
| Experience | Timeline (single col) | Timeline | Timeline |
| Education | Stack | 2-column | 2-column |
| Skills | 1-column | 2-column | 2-column |
| Contact CTA | Stack, full-width button | Same | Left-aligned |

---

## What NOT to do

- No `border-radius` anywhere (sharp edges = editorial aesthetic)
- No colored accents (pure black and white only)
- No gradients or shadows
- Do not center-align body text — always left-align
- Do not add progress bars, skill meters, or percentages
- Do not add social media icons to the navbar
- Do not use `animate-pulse` on skeleton loaders or decorative elements
- Do not use `any` in TypeScript — strict types only
- Do not put all content in one giant component — use the file structure above
- All `motion.div` transitions should use `ease: [0.16, 1, 0.3, 1]` (expo out) not the Framer defaults
