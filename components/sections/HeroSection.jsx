"use client";

import { useEffect, useRef, Suspense } from "react";
import dynamic from "next/dynamic";
import { Mail, Rocket, ArrowRight } from "lucide-react";
import { Github, Linkedin, Twitter } from "../ui/BrandIcons";

const Scene3D = dynamic(() => import("../3d/Scene3D"), { ssr: false });

export default function HeroSection() {
  const titleRef = useRef(null);

  useEffect(() => {
    // Staggered animation on load
    const elements = document.querySelectorAll(".hero-animate");
    elements.forEach((el, i) => {
      const elem = el;
      elem.style.opacity = "0";
      elem.style.transform = "translateY(40px)";
      setTimeout(
        () => {
          elem.style.transition = "opacity 0.8s ease, transform 0.8s ease";
          elem.style.opacity = "1";
          elem.style.transform = "translateY(0)";
        },
        200 + i * 150,
      );
    });
  }, []);

  return (
    <section
      id="hero"
      className="min-h-[100svh] flex flex-col items-center px-6 md:px-[60px] relative overflow-hidden text-center pt-28 pb-12 md:pt-0 md:pb-0 md:justify-center"
    >
      {/* Center Content */}
      <div className="z-10 relative flex flex-col flex-1 w-full justify-between md:block md:flex-none">
        
        {/* Top: Availability */}
        <div className="pt-2 md:pt-0">
          <p
            className="hero-animate font-display text-[12px] tracking-[4px] uppercase text-gold"
          >
            &#47;&#47; Available for opportunities
          </p>
        </div>

        {/* Middle: Main Content */}
        <div className="flex flex-col justify-center items-center my-auto md:mt-10 md:mb-0">
          <h1
            ref={titleRef}
            className="hero-animate font-display text-[clamp(28px,8.5vw,96px)] font-bold leading-[1.1] text-cream mb-2 flex justify-center gap-2 md:block md:mt-2"
          >
            <span>Chanchal</span>
            <span className="text-gold italic md:ml-4">
              Chauhan
            </span>
          </h1>

          <h2
            className="hero-animate font-display text-[clamp(18px,3vw,32px)] font-light text-muted tracking-[1px]"
          >
            Full Stack Developer (MERN / Next.js)
          </h2>

          <p
            className="hero-animate font-display text-[14px] md:text-[15px] leading-[1.8] text-cream/60 max-w-[600px] mx-auto mt-4 mb-8 md:mb-14 px-4 md:px-0"
          >
            I build modern, responsive web applications using Next.js and the MERN
            stack. Passionate about creating clean UI and scalable backend
            systems.
          </p>

          <div
            className="hero-animate flex flex-col sm:flex-row gap-5 items-center justify-center w-full sm:w-auto"
          >
            <a
              href="#projects"
              className="font-display text-[13px] tracking-[2px] uppercase text-charcoal bg-gold px-8 py-3.5 no-underline transition-all duration-300 font-medium flex items-center gap-2.5 hover:bg-gold-light w-full sm:w-auto justify-center"
            >
              <Rocket size={18} />
              View Projects
            </a>
            <a
              href="#contact"
              className="font-display text-[13px] tracking-[2px] uppercase text-cream no-underline flex items-center gap-2.5 transition-colors duration-300 hover:text-gold w-full sm:w-auto justify-center mt-2 sm:mt-0"
            >
              <Mail size={18} />
              Contact Me
              <ArrowRight size={18} />
            </a>
          </div>
        </div>

        {/* Bottom: Social Links */}
        <div
          className="hero-animate flex flex-wrap gap-6 md:gap-8 justify-center mt-auto md:mt-12"
        >
          {[
            {
              name: "GitHub",
              url: "https://github.com/chanchal7068",
              icon: <Github size={20} />,
            },
            {
              name: "LinkedIn",
              url: "https://www.linkedin.com/in/chanchalchauhandeveloper/",
              icon: <Linkedin size={20} />,
            },
            {
              name: "Twitter",
              url: "https://x.com/chanchal_softx1",
              icon: <Twitter size={20} />,
            },
          ].map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-all duration-300 flex items-center gap-2 no-underline hover:text-gold hover:-translate-y-0.5"
            >
              {social.icon}
              <span
                className="font-display text-[11px] tracking-[2px] uppercase"
              >
                {social.name}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Background: 3D Scene */}
      <div className="absolute top-0 left-0 w-full h-full z-[1]">
        <Suspense fallback={null}>
          <Scene3D />
        </Suspense>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 z-10 hidden md:flex">
        <span className="font-display text-[10px] tracking-[3px] uppercase text-muted">
          Scroll
        </span>
        <div
          className="w-[1px] h-[60px] animate-fade-up"
          style={{
            background: "linear-gradient(to bottom, var(--gold), transparent)",
            animation: "fadeUp 2s ease infinite",
          }}
        />
      </div>
    </section>
  );
}
