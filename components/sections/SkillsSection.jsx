'use client'

import { useEffect, useRef } from 'react'

const skillCategories = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React' },
      { name: 'Next.js' },
      { name: 'JavaScript' },
      { name: 'Tailwind CSS' },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js' },
      { name: 'Express' },
      { name: 'REST APIs' },
      { name: 'MongoDB' },
    ],
  },
  {
    title: 'Tools & DevOps',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Vercel' },
    ],
  },
]

const techStack = [
  'React', 'Next.js', 'JavaScript', 'Tailwind CSS', 'Node.js',
  'Express', 'REST APIs', 'MongoDB', 'Git', 'GitHub', 'Vercel'
]

export default function SkillsSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate skill bars
            entry.target.querySelectorAll('.skill-bar-fill').forEach((bar) => {
              const b = bar
              const level = b.getAttribute('data-level') || '0'
              setTimeout(() => {
                b.style.width = level + '%'
              }, 300)
            })
          }
        })
      },
      { threshold: 0.3 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-20 px-6 md:py-[120px] md:px-[60px]"
      style={{ background: 'rgba(245,240,232,0.02)' }}
    >
      {/* Section Header */}
      <div className="text-center mb-12 md:mb-[80px]">
        <div className="section-line mx-auto mb-4" />
        <p className="font-display text-[11px] tracking-[4px] uppercase text-gold mb-4">
          Expertise
        </p>
        <h2 className="font-display text-[clamp(32px,4vw,56px)] font-light text-cream">
          Skills &{' '}
          <span className="text-gold italic">Technologies</span>
        </h2>
      </div>

      {/* Skill Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 mb-12 md:mb-[80px]">
        {skillCategories.map((cat) => (
          <div key={cat.title} className="glass-card p-6 md:p-10">
            <h3 className="font-display text-[20px] md:text-[24px] font-normal text-gold mb-6 md:mb-8">
              {cat.title}
            </h3>
            <div className="flex flex-col gap-6">
              {cat.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="font-display text-[13px] text-cream">
                      {skill.name}
                    </span>
                    <span className="font-display text-[11px] text-gold">
                      {/* {skill.level}% */}
                    </span>
                  </div>
                  <div className="h-[2px] bg-[#F5F0E8]/10 relative overflow-hidden">
                    <div
                      className="skill-bar-fill absolute left-0 top-0 h-full w-0 transition-all duration-[1200ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
                      data-level={skill.level}
                      style={{
                        background: 'linear-gradient(to right, var(--gold-dark), var(--gold-light))',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Tech Stack Pills */}
      <div className="text-center">
        <p className="font-display text-[11px] tracking-[3px] uppercase text-muted mb-6">
          Also worked with
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="font-display text-[11px] md:text-[12px] text-muted border border-gold/15 px-3 py-1.5 md:px-4 md:py-1.5 transition-all duration-300 cursor-default hover:text-gold hover:border-gold"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
