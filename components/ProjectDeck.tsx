"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const slides = [
  {
    label: "Bureau of Reclamation",
    title: "Hydropower controls",
    description: "I write real-time QNX drivers for the hardware that measures generator signals.",
    photo: "/projects/bor-2026/hooverGenerators.png",
    href: "/experience/bor",
  },
  {
    label: "FIRST RF",
    title: "Phased-array electronics",
    description: "I designed RF boards and wrote SPI drivers in Zephyr.",
    photo: "/projects/testing.jpeg",
    href: "/experience/first-rf",
  },
  {
    label: "NASA Student Launch",
    title: "Leading the payload team",
    description: "I led a nine-person team through design, assembly and flight of a soil analysis payload.",
    photo: "/projects/payload_team.jpg",
    href: "/projects/usli",
  },
  {
    label: "High-power rocketry",
    title: "Level 1 flight",
    description: "I designed, built and launched a high-power rocket for my NAR certification.",
    photo: "/rocket_launch/me_L1.jpeg",
    href: "/projects/l1-certification",
  },
];

export default function ProjectDeck() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const start = useRef<number | null>(null);
  const swiped = useRef(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!motion.matches);
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex(i => (i + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [playing]);

  function step(direction: number) {
    setPlaying(false);
    setIndex(i => (i + direction + slides.length) % slides.length);
  }

  return (
    <section id="work" className="deck scroll-mt-24" aria-label="Selected work" aria-roledescription="carousel"
      onKeyDown={event => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}>
      <div className="stack"
        onFocus={() => setPlaying(false)}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          start.current = event.clientX;
          swiped.current = false;
          if (!(event.target as Element).closest("a")) {
            event.currentTarget.setPointerCapture(event.pointerId);
          }
        }}
        onPointerCancel={() => { start.current = null; }}
        onPointerUp={event => {
          if (start.current === null || !event.isPrimary) return;
          const delta = event.clientX - start.current;
          start.current = null;
          if (Math.abs(delta) > 35) {
            swiped.current = true;
            step(delta < 0 ? 1 : -1);
          }
        }}
        onClickCapture={event => {
          if (swiped.current && event.detail) event.preventDefault();
        }}>
        {slides.map((slide, i) => (
          <article key={slide.href} inert={i !== index}
            data-pos={(i - index + slides.length) % slides.length}>
            <Image src={slide.photo} alt="" fill priority={i === 0} draggable={false}
              sizes="(max-width: 800px) 82vw, 40vw" />
            <div>
              <small>{slide.label}</small>
              <h2>{slide.title}</h2>
              {slide.description}
              <Link href={slide.href} draggable={false} aria-label={`Explore ${slide.title}`}>Explore work ↗</Link>
            </div>
          </article>
        ))}
      </div>
      <div className="controls">
        <small aria-live={playing ? "off" : "polite"}>
          Selected work / 0{index + 1} — 0{slides.length}
          <span className="sr-only">{slides[index].title}</span>
        </small>
        <button aria-label={playing ? "Pause rotation" : "Start rotation"}
          onClick={() => setPlaying(!playing)}>{playing ? "Ⅱ" : "▶"}</button>
        <button aria-label="Previous project" onClick={() => step(-1)}>←</button>
        <button aria-label="Next project" onClick={() => step(1)}>→</button>
      </div>
    </section>
  );
}
