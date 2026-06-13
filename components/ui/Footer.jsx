import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="py-10 px-6 md:px-[60px] border-t border-gold/10 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0">
      <span className="font-display text-[18px] md:text-[20px] font-light text-cream tracking-[2px]">
        Chanchal Chauhan<span className="text-gold"> .</span>
      </span>

      <p className="font-display text-[10px] md:text-[11px] tracking-[2px] text-muted flex items-center gap-1.5 uppercase text-center md:text-left leading-relaxed max-w-[250px] md:max-w-none">
        © {new Date().getFullYear()} — Designed & Built with <Heart size={12} color="var(--gold)" fill="var(--gold)" className="shrink-0" />
      </p>

      {/* <p className="font-display text-[10px] md:text-[11px] tracking-[2px] text-muted uppercase">
        Next.js + Three.js
      </p> */}
    </footer>
  )
}
