'use client'

import { useState } from 'react'
import { ArrowRight, ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react'
import { Github } from '../ui/BrandIcons'

const projects = [
  {
    number: '01',
    title: 'E-Commerce Platform',
    description:
      'A full-stack e-commerce application with authentication, product management, and payment integration.',
    tech: ['Next.js', 'JavaScript', 'MongoDB', 'Restful API', 'Tailwind'],
    features: [
      'User login & signup',
      'Add to cart & checkout',
      'Admin panel for product management',
    ],
    learned: [
      'API design and backend structure',
      'State management',
      'Performance optimization',
    ],
    link: '#',
    github: 'https://github.com/ankitsonu5/kfs2026',
    featured: true,
  },
  {
    number: '02',
    title: 'Quiz App (TypeScript Based)',
    description:
      'An interactive quiz application built using TypeScript, featuring real-time question handling and score tracking. The app allows users to attempt multiple-choice questions and instantly view their results.',
    tech: ['TypeScript', 'Next.js', 'MongoDB', 'Restful API', 'Tailwind'],
    features: [
      'Multiple-choice questions (MCQ based)',
      'Real-time score calculation',
      'Next/Previous question navigation',
      'Result summary at the end',
      'Clean and responsive UI',
      'Leaderboard & category selection'
    ],
    learned: [
      'Improved understanding of TypeScript types and interfaces',
      'Learned state management in React',
      'Built reusable components',
      'Handled user interaction and dynamic rendering'
    ],
    link: 'https://quizbela.com/',
    github: 'https://github.com/ankitsonu5/hotbela-quiz-game',
    featured: true,
  },
]

export default function ProjectsSection() {
  const [hovered, setHovered] = useState(null)

  return (
    <section id="projects" className="py-20 px-6 md:py-[120px] md:px-[60px]">
      {/* Header */}
      <div className="mb-12 md:mb-[80px]">
        <div className="section-line" />
        <p className="font-display text-[11px] tracking-[4px] uppercase text-gold mb-4">
          Selected Work
        </p>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 md:gap-0">
          <h2 className="font-display text-[clamp(32px,4vw,56px)] font-light text-cream leading-tight">
            Featured{' '}
            <span className="text-gold italic">Projects</span>
          </h2>
          <a
            href="https://github.com/chanchal7068"
            target="_blank"
            className="font-display text-[13px] tracking-[2px] uppercase text-muted no-underline flex items-center gap-2 transition-colors duration-300 hover:text-gold"
          >
            All Projects <ArrowRight size={16} />
          </a>
        </div>
      </div>

      {/* Projects List */}
      <div className="flex flex-col">
        {projects.map((project, index) => (
          <div
            key={project.number}
            onMouseEnter={() => setHovered(project.number)}
            onMouseLeave={() => setHovered(null)}
            className={`border-t border-gold/10 py-10 md:py-16 flex flex-col lg:grid lg:grid-cols-[80px_1fr_auto] gap-6 lg:gap-10 items-start transition-all duration-300 ${
              index === projects.length - 1 ? 'border-b' : ''
            } ${hovered && hovered !== project.number ? 'lg:opacity-40' : 'opacity-100'}`}
          >
            {/* Number */}
            <span className={`font-display text-[36px] lg:text-[48px] font-light transition-colors duration-300 lg:-mt-2 ${
              hovered === project.number ? 'text-gold' : 'text-gold/30 lg:text-gold/20'
            }`}>
              {project.number}
            </span>

            {/* Content */}
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="font-display text-[24px] md:text-[32px] font-normal text-cream mb-4 transition-colors duration-300 flex flex-wrap items-center gap-4">
                  {project.title}
                  {project.featured && (
                    <span className="font-display text-[10px] tracking-[2px] text-gold border border-gold-dark px-3 py-1 rounded-[2px] uppercase">
                      Featured
                    </span>
                  )}
                </h3>
                <p className="font-display text-[14px] md:text-[15px] leading-[1.8] text-cream/70 max-w-[700px] mb-6 md:mb-8">
                  {project.description}
                </p>

                {/* Features & What I Learned (Grid) */}
                {(project.features || project.learned) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 mb-6 md:mb-8 p-5 md:p-6 bg-gold/5 border-l-2 border-gold">
                    {project.features && (
                      <div>
                        <h4 className="font-display text-[11px] md:text-[12px] text-gold uppercase tracking-[2px] mb-4">
                          Key Features
                        </h4>
                        <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
                          {project.features.map(f => (
                            <li key={f} className="font-display text-[12px] md:text-[13px] text-cream/60 flex items-start gap-2">
                              <Sparkles size={12} color="var(--gold)" className="mt-0.5 shrink-0" /> 
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {project.learned && (
                      <div>
                        <h4 className="font-display text-[11px] md:text-[12px] text-gold uppercase tracking-[2px] mb-4">
                          What I Learned
                        </h4>
                        <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
                          {project.learned.map(l => (
                            <li key={l} className="font-display text-[12px] md:text-[13px] text-cream/60 flex items-start gap-2">
                              <CheckCircle2 size={12} color="var(--gold)" className="mt-0.5 shrink-0" /> 
                              <span>{l}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex gap-2 flex-wrap mt-4">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="font-display text-[10px] md:text-[11px] text-gold bg-gold/10 px-3 py-1 rounded-[20px] tracking-[1px]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Links */}
            <div className={`flex flex-row lg:flex-col gap-4 lg:gap-6 pt-6 lg:pt-2 transition-opacity duration-300 w-full lg:w-auto ${
              hovered === project.number ? 'opacity-100' : 'lg:opacity-0 opacity-100'
            }`}>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-[11px] md:text-[12px] tracking-[2px] uppercase text-muted no-underline transition-colors duration-300 lg:text-right flex items-center gap-2 lg:justify-end hover:text-cream"
              >
                <Github size={14} /> GitHub
              </a>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-[11px] md:text-[12px] tracking-[2px] uppercase text-gold no-underline transition-colors duration-300 lg:text-right flex items-center gap-2 lg:justify-end hover:text-gold-light"
              >
                Live Demo <ExternalLink size={14} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
