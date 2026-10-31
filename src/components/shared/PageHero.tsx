import Image from "next/image";
import styles from "./PageHero.module.css";

type PageHeroProps = {
  aside?: React.ReactNode;
  description: React.ReactNode;
  eyebrow: string;
  title: React.ReactNode;
  titleId?: string;
};

export default function PageHero({ aside, description, eyebrow, title, titleId }: PageHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby={titleId}>
      <div className={styles.copy}>
        <p>{eyebrow}</p>
        <h1 id={titleId}>{title}</h1>
        <span>{description}</span>
      </div>
      <Image className={styles.flower} src="/sanctuary/sanctuary-floral-corner.png" alt="" width={628} height={628} />
      {aside && <div className={styles.aside}>{aside}</div>}
    </section>
  );
}
