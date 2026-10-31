import Link from "next/link";
import { CalendarIcon } from "@/app/portal/home/_components/HomeIcons";
import styles from "./PromoteEventCard.module.css";

export default function PromoteEventCard() {
  return (
    <section className={styles.card}>
      <h2><CalendarIcon /> Promote Your Event</h2>
      <p>Reach sisters looking for meaningful gatherings, workshops, and community events.</p>
      <Link href="/portal/events/submit">Promote Event</Link>
    </section>
  );
}
