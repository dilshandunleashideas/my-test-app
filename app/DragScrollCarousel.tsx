'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const horizontalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = horizontalRef.current;
    if (!element) return;

    const sections = gsap.utils.toArray('.panel');
    const totalWidth = element.scrollWidth;

    gsap.to(sections, {
      xPercent: -100 * (sections.length - 1),
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        pin: true,
        scrub: 1,
        snap: 1 / (sections.length - 1),
        end: () => `+=${totalWidth}`,
      },
    });
  }, []);

  return (
    <main className="h-[400vh]">
      {/* Top Section */}
      <section className="h-screen bg-blue-200 flex items-center justify-center text-4xl font-bold">
        Vertical Section 1
      </section>

      {/* Horizontal Scroll Section */}
      <section className="h-screen overflow-hidden" ref={horizontalRef}>
        <div className="flex h-full w-[400vw]">
          <div className="panel w-screen h-full bg-orange-400 flex items-center justify-center text-4xl">
            Panel 1
          </div>
          <div className="panel w-screen h-full bg-pink-400 flex items-center justify-center text-4xl">
            Panel 2
          </div>
          <div className="panel w-screen h-full bg-green-400 flex items-center justify-center text-4xl">
            Panel 3
          </div>
          <div className="panel w-screen h-full bg-yellow-400 flex items-center justify-center text-4xl">
            Panel 4
          </div>
        </div>
      </section>

      {/* Bottom Section */}
      <section className="h-screen bg-blue-300 flex items-center justify-center text-4xl font-bold">
        Vertical Section 2
      </section>
    </main>
  );
}
