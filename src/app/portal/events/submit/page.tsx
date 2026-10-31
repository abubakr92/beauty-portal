import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/shared/PageHero";
import EventSubmissionForm, { EventSubmissionActions } from "./EventSubmissionForm";
import { PaymentLogos } from "./PaymentLogos";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Promote Your Event | Nothing But Beauty",
  description: "Reach women looking for meaningful events, workshops, gatherings, and community experiences.",
};

const promotionFeatures = [
  "Featured listing on the Nothing But Beauty Portal Events page",
  "Event card with your image, description, date, location, and registration link",
  "Visibility within the Nothing But Beauty community",
  "Direct link to your own registration or ticketing page",
  "Eligible for additional promotion through Nothing But Beauty social channels, where appropriate.",
] as const;

export default function PromoteEventPage() {
  return (
    <main className={styles.page}>
      <PageHero
        eyebrow="SHARE. PROMOTE. CONNECT."
        title="Promote Your Event"
        description={<>Reach women looking for meaningful events, workshops, gatherings, and community experiences.<br />Submit your event to be featured on the Nothing But Beauty Portal for a one-time promotional fee of $15.</>}
      />

      <section className={styles.formShell}>
        <div className={styles.notice}><span aria-hidden="true">i</span><p>Attendees will register and pay through your own external link. We only promote your events on our platform.</p></div>

        <EventSubmissionForm className={styles.formGrid}>
          <aside className={styles.promotionCard}>
            <Image className={styles.megaphone} src="/join-community/promotion-megaphone.webp" alt="" width={68} height={68} />
            <h2>Promote Your Event for $15</h2>
            <p className={styles.feeNote}>One-time promotional fee per event</p>

            <section className={styles.includes}>
              <h3>Your Promotion Includes</h3>
              <ul>{promotionFeatures.map((feature) => <li key={feature}><span>✓</span>{feature}</li>)}</ul>
              <p>Your promotion also helps us continue building opportunities, resources, and connections for women in our community.</p>
            </section>

            <section className={styles.paymentBox}>
              <h3>Secure Checkout</h3>
              <p>Your $15 promotional fee is a one-time payment for this event submission.</p>
              <PaymentLogos />
              <EventSubmissionActions />
            </section>
          </aside>
        </EventSubmissionForm>
      </section>
    </main>
  );
}
