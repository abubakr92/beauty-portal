"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { promotedEvents } from "@/app/portal/events/data";
import { CalendarIcon, MapPinIcon } from "@/app/portal/home/_components/HomeIcons";
import styles from "./EventSpotlight.module.css";

const ROTATION_INTERVAL = 5000;

export default function EventSpotlight() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [savedEvents, setSavedEvents] = useState<string[]>([]);
  const event = promotedEvents[activeIndex];
  const saved = savedEvents.includes(event.id);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % promotedEvents.length);
    }, ROTATION_INTERVAL);
    return () => window.clearInterval(timer);
  }, [activeIndex, paused]);

  function toggleSaved() {
    setSavedEvents((current) => current.includes(event.id) ? current.filter((id) => id !== event.id) : [...current, event.id]);
  }

  return (
    <section
      aria-label="Upcoming event spotlight"
      aria-roledescription="carousel"
      className={styles.spotlight}
      onBlur={(blurEvent) => { if (!blurEvent.currentTarget.contains(blurEvent.relatedTarget)) setPaused(false); }}
      onFocus={() => setPaused(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <article className={styles.slide} key={event.id}>
        <div className={styles.media}>
          <Image src={event.image} alt="" fill sizes="(max-width: 760px) 100vw, 620px" />
        </div>

        <div className={styles.copy}>
          <span className={styles.label}>Upcoming Event Spotlight</span>
          <h2>{event.title}</h2>
          <p className={styles.tagline}>{event.tagline}</p>
          <p className={styles.description}>{event.description}</p>
          <ul className={styles.meta}>
            <li><CalendarIcon /> {event.dateLabel}</li>
            <li><MapPinIcon /> {event.location}</li>
          </ul>
          <div className={styles.actions}>
            <Link href={`/portal/events/${event.id}`}>View Details</Link>
            <button aria-pressed={saved} onClick={toggleSaved} type="button">{saved ? "Saved" : "Save Event"}</button>
          </div>
        </div>
      </article>

      <div className={styles.dots}>
        {promotedEvents.map((item, index) => (
          <button aria-label={`Show ${item.title}`} aria-pressed={activeIndex === index} key={item.id} onClick={() => setActiveIndex(index)} type="button" />
        ))}
      </div>
    </section>
  );
}
