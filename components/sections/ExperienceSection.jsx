'use client'

import { Award } from 'lucide-react'

const experiences = [
  {
    period: '2026 — Present',
    role: 'Full Stack Developer Intern',
    company: 'Sarthak Tech.',
    description:
      'Working on web applications using Next.js and backend APIs. Gaining real-world development experience.',
    highlights: ['Next.js', 'Node.js',],
  },
  // {
  //   period: '2022 — 2023',
  //   role: 'Full Stack Developer',
  //   company: 'Startup Name',
  //   description:
  //     'Built and shipped 3 major product features from concept to production. Implemented CI/CD pipelines that reduced deployment time from hours to minutes.',
  //   highlights: ['React', 'Express', 'MongoDB', 'Docker', 'GitHub Actions'],
  // },
  // {
  //   period: '2021 — 2022',
  //   role: 'Frontend Developer',
  //   company: 'Agency Name',
  //   description:
  //     'Delivered pixel-perfect, responsive interfaces for 10+ clients across industries. Specialized in React-based SPAs with complex state management.',
  //   highlights: ['React', 'TypeScript', 'GraphQL', 'Figma'],
  // },
]

const education = [
  {
    period: '2023 — 2024',
    degree: '12th',
    institution: 'K.N.K Inter College, Uchauri, Ghazipur',
    gpa: '75.2%',
  },
]

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-20 px-6 md:py-[120px] md:px-[60px]"
      style={{ background: 'rgba(245,240,232,0.015)' }}
    >
      {/* Header */}
      <div className="text-center mb-12 md:mb-[80px]">
        <div className="section-line mx-auto mb-4" />
        <p className="font-display text-[11px] tracking-[4px] uppercase text-gold mb-4">
          Journey
        </p>
        <h2 className="font-display text-[clamp(32px,4vw,56px)] font-light text-cream">
          Experience &{' '}
          <span className="text-gold italic">Education</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[80px]">
        {/* Work Experience */}
        <div>
          <h3 className="font-display text-[20px] md:text-[24px] font-normal text-gold mb-8 md:mb-12 tracking-[1px]">
            Work Experience
          </h3>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-gold to-transparent opacity-30" />

            <div className="flex flex-col gap-10 md:gap-12">
              {experiences.map((exp, i) => (
                <div key={i} className="pl-6 md:pl-8 relative">
                  {/* Dot */}
                  <div className="absolute -left-[4px] top-1.5 w-[9px] h-[9px] rounded-full bg-gold border-2 border-charcoal" />

                  <p className="font-display text-[10px] md:text-[11px] tracking-[2px] text-gold mb-2 uppercase">
                    {exp.period}
                  </p>
                  <h4 className="font-display text-[18px] md:text-[22px] font-normal text-cream mb-1">
                    {exp.role}
                  </h4>
                  <p className="font-display text-[12px] md:text-[13px] text-muted mb-3">
                    {exp.company}
                  </p>
                  <p className="font-display text-[13px] md:text-[14px] leading-[1.7] text-cream/55 mb-4">
                    {exp.description}
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    {exp.highlights.map((h) => (
                      <span
                        key={h}
                        className="font-display text-[9px] md:text-[10px] text-gold border border-gold/20 px-2.5 py-1"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Education */}
        <div>
          <h3 className="font-display text-[20px] md:text-[24px] font-normal text-gold mb-8 md:mb-12 tracking-[1px]">
            Education
          </h3>

          {education.map((edu, i) => (
            <div
              key={i}
              className="glass-card p-6 md:p-10 mb-6 md:mb-8"
            >
              <p className="font-display text-[10px] md:text-[11px] tracking-[2px] text-gold mb-3 uppercase">
                {edu.period}
              </p>
              <h4 className="font-display text-[20px] md:text-[26px] font-normal text-cream mb-2">
                {edu.degree}
              </h4>
              <p className="font-display text-[13px] md:text-[14px] text-muted mb-4">
                {edu.institution}
              </p>
              <span className="font-display text-[12px] md:text-[13px] text-gold">
                {edu.gpa}
              </span>
            </div>
          ))}

          {/* Certifications placeholder */}
          <div className="glass-card p-6 md:p-10">
            <h4 className="font-display text-[18px] md:text-[22px] font-normal text-cream mb-6">
              Certifications
            </h4>
            {['Full Stack Certified Developer',].map((cert) => (
              <div
                key={cert}
                className="flex items-center gap-3 pb-4 mb-4 border-b border-gold/10 last:border-0 last:mb-0 last:pb-0"
              >
                <Award size={18} color="var(--gold)" />
                <span className="font-display text-[13px] md:text-[14px] text-cream/70">
                  {cert}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
