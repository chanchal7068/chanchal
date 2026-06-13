'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[1000] px-6 md:px-[60px] py-4 md:py-6 flex items-center justify-between transition-all duration-500 ease-in-out ${
          scrolled
            ? 'bg-charcoal/95 backdrop-blur-md border-b border-gold/10'
            : 'bg-transparent border-transparent'
        }`}
      >
        {/* Logo */}
        <a
          href="#"
          className="font-display text-xl md:text-2xl font-light text-cream no-underline tracking-[2px] z-[1001]"
        >
          Chanchal Chauhan<span className="text-gold">.</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex gap-10 items-center">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="gold-underline font-display text-[13px] font-normal tracking-[2px] uppercase text-muted no-underline transition-colors duration-300 hover:text-cream"
            >
              {link.label}
            </a>
          ))}
          {/* CTA Button */}
          <a
            href="/chanchal-resume.pdf"
            target="_blank"
            className="font-display text-[12px] tracking-[2px] uppercase text-gold border border-gold-dark px-6 py-2.5 no-underline transition-all duration-300 hover:bg-gold hover:text-charcoal"
          >
            Resume
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-gold focus:outline-none z-[1001]"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[999] bg-charcoal/95 backdrop-blur-lg flex flex-col items-center justify-center transition-all duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-8 items-center">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-display text-lg tracking-[2px] uppercase text-muted hover:text-gold transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/chanchal-resume.pdf"
            target="_blank"
            onClick={() => setMenuOpen(false)}
            className="font-display text-sm tracking-[2px] uppercase text-charcoal bg-gold border border-gold-dark px-8 py-3 mt-4 no-underline transition-all duration-300 hover:bg-gold-light"
          >
            Resume
          </a>
        </div>
      </div>
    </>
  )
}
