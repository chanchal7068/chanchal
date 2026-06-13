"use client";

import { useEffect, useRef } from "react";
import { Rocket } from "lucide-react";

const stats = [
  { number: "5+", label: "Projects Built" },
  { number: "2+", label: "Full Stack Applications" },
  { number: <Rocket size={32} />, label: "Learning Daily" },
  // { number: "∞", label: "Lines of Code" },
];

export default function AboutSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".about-animate").forEach((el, i) => {
              const elem = el;
              setTimeout(() => {
                elem.style.opacity = "1";
                elem.style.transform = "translateY(0)";
              }, i * 150);
            });
          }
        });
      },
      { threshold: 0.2 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 px-6 md:py-[120px] md:px-[60px] grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[80px] items-center"
    >
      {/* Left: Image placeholder */}
      <div
        className="about-animate relative w-full max-w-lg mx-auto lg:max-w-none"
        style={{
          opacity: 0,
          transform: "translateY(40px)",
          transition: "all 0.8s ease",
        }}
      >
        <div
          className="w-full aspect-[3/2] bg-gold/5 border border-gold/20 flex items-center justify-center relative overflow-hidden"
        >
          {/* Replace with your actual image */}
          <div
            className="font-display text-[18px] text-muted tracking-[3px] uppercase"
          >
            <img src="/chanchal.png" alt="Chanchal" className="w-full h-full object-cover" />
          </div>

          {/* Corner decorators */}
          {["top-left", "top-right", "bottom-left", "bottom-right"].map(
            (pos) => (
              <div
                key={pos}
                className="absolute w-5 h-5"
                style={{
                  [pos.includes("top") ? "top" : "bottom"]: "-1px",
                  [pos.includes("left") ? "left" : "right"]: "-1px",
                  borderTop: pos.includes("top")
                    ? "2px solid var(--gold)"
                    : "none",
                  borderBottom: pos.includes("bottom")
                    ? "2px solid var(--gold)"
                    : "none",
                  borderLeft: pos.includes("left")
                    ? "2px solid var(--gold)"
                    : "none",
                  borderRight: pos.includes("right")
                    ? "2px solid var(--gold)"
                    : "none",
                }}
              />
            ),
          )}
        </div>

        {/* Floating tag */}
        <div
          className="absolute -bottom-6 -right-2 md:-bottom-8 md:-right-8 bg-gold p-4 md:p-6 text-charcoal z-10"
        >
          <div className="font-display text-2xl md:text-[32px] font-semibold leading-none mb-1">
            5+
          </div>
          <div className="font-display text-[10px] md:text-[11px] tracking-[2px] uppercase">
            Projects Built
          </div>
        </div>
      </div>

      {/* Right: Content */}
      <div className="mt-8 lg:mt-0">
        <div
          className="about-animate section-line"
          style={{
            opacity: 0,
            transform: "translateY(40px)",
            transition: "all 0.8s ease",
          }}
        />
        <p
          className="about-animate font-display text-[11px] tracking-[4px] uppercase text-gold mb-4"
          style={{
            opacity: 0,
            transform: "translateY(40px)",
            transition: "all 0.8s ease",
          }}
        >
          About Me
        </p>
        <h2
          className="about-animate font-display text-[clamp(32px,4vw,56px)] font-light leading-[1.15] mb-6 md:mb-8 text-cream"
          style={{
            opacity: 0,
            transform: "translateY(40px)",
            transition: "all 0.8s ease",
          }}
        >
          Building the web,
          <br />
          <span className="text-gold italic">
            one layer at a time.
          </span>
        </h2>

        <p
          className="about-animate font-display text-[14px] md:text-[15px] leading-[1.9] text-cream/65 mb-8 md:mb-10"
          style={{
            opacity: 0,
            transform: "translateY(40px)",
            transition: "all 0.8s ease",
          }}
        >
          I’m a passionate Full Stack Developer currently focused on building
          real-world projects using Next.js and the MERN stack. I enjoy turning
          ideas into functional web applications and continuously improving my
          skills in frontend and backend development. Currently, I’m learning
          system design, API optimization, and best practices to build scalable
          applications.
        </p>

        {/* Stats */}
        <div
          className="about-animate grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8"
          style={{
            opacity: 0,
            transform: "translateY(40px)",
            transition: "all 0.8s ease",
          }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-t border-gold/20 pt-4"
            >
              <div
                className="font-display text-[28px] md:text-[32px] font-light text-gold mb-1 md:mb-2 flex items-center h-10"
              >
                {stat.number}
              </div>
              <div
                className="font-display text-[10px] md:text-[11px] tracking-[1px] text-muted uppercase"
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
