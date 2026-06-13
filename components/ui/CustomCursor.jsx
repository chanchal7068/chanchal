"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    let mouseX = 0,
      mouseY = 0;
    let followerX = 0,
      followerY = 0;
    let isHovering = false;
    let prevX = 0;
    let flip = 1;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (mouseX < prevX - 2) flip = -1;
      else if (mouseX > prevX + 2) flip = 1;
      
      prevX = mouseX;

      // Update jet instantly with horizontal flip
      cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scaleX(${flip})`;
    };

    const animate = () => {
      // Smooth interpolation for the follower
      followerX += (mouseX - followerX) * 0.1;
      followerY += (mouseY - followerY) * 0.1;

      follower.style.transform = `translate3d(${followerX}px, ${followerY}px, 0)`;

      requestAnimationFrame(animate);
    };

    // Hover effects for magnetic and scale
    const handleMouseEnter = (e) => {
      isHovering = true;
      cursor.style.scale = "1.5";
      cursor.style.opacity = "0.8";
      follower.style.scale = "1.5";
      follower.style.background = "var(--gold)";
      follower.style.opacity = "0.3";
      follower.style.border = "none";
    };

    const handleMouseLeave = () => {
      isHovering = false;
      cursor.style.scale = "1";
      cursor.style.opacity = "1";
      follower.style.scale = "1";
      follower.style.background = "transparent";
      follower.style.opacity = "0.6";
      follower.style.border = "1px solid var(--gold)";
    };

    const elements = document.querySelectorAll("a, button");
    elements.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
    });

    window.addEventListener("mousemove", onMouseMove);
    const animationFrame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animationFrame);
      elements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="cursor-dot hidden md:block" />
      <div ref={followerRef} className="cursor-flare hidden md:block" />
    </>
  );
}
