import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import EventsBrowser from "./_components/EventsBrowser";
import EventsSearchPanel from "./_components/EventsSearchPanel";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Events & Workshops | Nothing But Beauty",
  description: "Discover meaningful events, workshops, and gatherings designed to connect, educate, and inspire.",
};

export default function EventsPage() {
  return (
    <main className={styles.page}>
      <PageHero
        eyebrow="GATHER. LEARN. INSPIRE."
        title="Events & Workshops"
        titleId="events-title"
        description="Discover meaningful events, workshops, and gatherings designed to connect, educate, and inspire."
      />

      <section className={styles.eventsShell} aria-label="Browse upcoming events">
        <EventsSearchPanel />

        <EventsBrowser />
      </section>
    </main>
  );
}
