import Image from "next/image";
import Link from "next/link";
import LegalModalLink from "./LegalModalLink";
import styles from "./MainFooter.module.css";

export default function MainFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.brand}>
          <Image src="/shared/brand-logo.svg" alt="Nothing But Beauty Portal" width={292} height={63} />
          <p>A faith-centered portal connecting women through sisterhood, knowledge, wellness, and purpose — united by faith.</p>
        </div>

        <div>
          <h2>Explore</h2>
          <Link href="/portal/sanctuary">Sanctuary</Link>
          <Link href="/portal/zehra-ai">Zehra AI</Link>
          <Link href="/portal/directory">Directory</Link>
          <Link href="/portal/events">Events</Link>
          <Link href="/portal/resources">Resources</Link>
        </div>

        <div>
          <h2>Company</h2>
          <Link href="/portal/about">About Us</Link>
          <Link href="/portal/about#mission">Our Mission</Link>
          <a href="mailto:hello@nothingbutbeautyportal.com?subject=Careers">Careers</a>
          <Link href="/portal/about#inquiry">Contact Us</Link>
        </div>

        <div>
          <h2>Support</h2>
          <Link href="/portal/resources">Help Center</Link>
          <Link href="/portal/sanctuary#community-guidelines">Community Guidelines</Link>
          <LegalModalLink document="privacy">Privacy Policy</LegalModalLink>
          <LegalModalLink document="terms">Terms of Service</LegalModalLink>
        </div>

        <div className={styles.contact}>
          <h2>Get in Touch</h2>
          <p>Have a question or an idea? We&apos;d love to hear from you.</p>
          <Link href="/portal/about#inquiry">Contact Us</Link>
        </div>
      </div>
      <p className={styles.copyright}>© 2025 Nothing But Beauty Portal. All rights reserved.</p>
    </footer>
  );
}
