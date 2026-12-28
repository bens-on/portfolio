"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./about.module.css";

// Representative locations, not a record of cities or routes.
type Place = [name: string, longitude: number, latitude: number];
type Region = { name: string; center: [number, number]; span: number; places: Place[] };

const regions: Region[] = [
  {
    name: "North America", center: [-100, 40], span: 85,
    places: [["United States", -98, 39], ["Canada", -106, 55], ["Mexico", -102, 23]],
  },
  {
    name: "Caribbean", center: [-67.8, 15.6], span: 16,
    places: [["Aruba", -69.97, 12.52], ["Puerto Rico", -66.45, 18.22]],
  },
  {
    name: "Western Europe", center: [3, 47], span: 29,
    places: [["England", -1.5, 52.5], ["Netherlands", 5.5, 52.2], ["Germany", 10.4, 51.1],
      ["France", 2.3, 46.5], ["Spain", -3.6, 40.3]],
  },
  {
    name: "Mediterranean", center: [23, 41], span: 42,
    places: [["Italy", 10.9, 44.6], ["Vatican City", 12.45, 41.9], ["Croatia", 16.2, 45.5],
      ["Greece", 22.3, 39.2], ["Crete, Greece", 24.9, 35.22], ["Turkey", 35, 39]],
  },
];

const placeCount = regions.reduce((total, region) => total + region.places.length, 0);

function scrollTarget() {
  return window.innerHeight * (window.innerWidth <= 760 ? 0.60 : 0.5);
}

export default function TravelMap() {
  const groups = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [selection, setSelection] = useState<Place | null>(null);
  const region = regions[active];
  const [lon, lat] = selection ? [selection[1], selection[2]] : region.center;
  const island = selection?.[0] === "Aruba";
  const span = selection?.[0] === "Crete, Greece" ? 5 : selection ? region.span * 0.52 : region.span;

  useEffect(() => {
    const container = groups.current!;
    let frame = 0;
    function update() {
      frame = 0;
      const target = scrollTarget();
      const next = Array.from(container.children).findIndex(
        child => child.getBoundingClientRect().bottom > target
      );
      const current = next < 0 ? regions.length - 1 : next;
      setActive(current);
      setSelection(place => place && regions[current].places.includes(place) ? place : null);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);



  return (
    <section className={styles.travel} aria-label="Places I’ve visited">
      <div className={styles.atlas}>
        <div className="eyebrow">Travel · {placeCount} places</div>
        <h2>I love to travel</h2>
        <div className={styles.map} aria-hidden="true">
          {island ? (
            <svg viewBox="8973 6728 60 40" className={styles.inset}>
              {/* Natural Earth 1:50m outline, in the same coordinates as travel-land.svg. */}
              <path d="M9010 6755V6758L9006 6756 8993 6745 8995 6740 8996 6739 9003 6743Z" />
            </svg>
          ) : (
          <div className={styles.land} style={{
            width: (230 / span * 100) + "%",
            left: (50 - (lon + 160) / span * 100) + "%",
            top: (50 - (80 - lat) / span * 150) + "%",
          }} />
          )}
          {regions.flatMap(group => group.places.map(place => (
            <i key={place[0]} hidden={island && selection !== place} data-highlight={selection ? selection === place : group === region}
              style={{ left: (50 + (place[1] - lon) / span * 100) + "%",
                top: (50 + (lat - place[2]) / span * 150) + "%" }} />
          )))}
          <span>{selection?.[0] ?? region.name}</span>
        </div>
        <div className={styles.credit}>Select a place to zoom · Map by <a href="https://www.naturalearthdata.com/">Natural Earth</a></div>
      </div>
      <div ref={groups} className={styles.places}>
        {regions.map((group, i) => (
          <div key={group.name} data-active={active === i}>
            <h3>{group.name}</h3>
            {group.places.map(place => (
              <button key={place[0]} type="button" aria-pressed={selection === place}
                onClick={event => {
                  if (active !== i) {
                    const rect = event.currentTarget.parentElement!.getBoundingClientRect();
                    const target = scrollTarget();
                    window.scrollBy({ top: rect.top + rect.height / 2 - target, behavior: "instant" });
                    setActive(i);
                  }
                  setSelection(selection === place ? null : place);
                }}>
                {place[0]} <span aria-hidden>{selection === place ? "−" : "+"}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
