import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AboutIcon, { type AboutIconName } from "./AboutIcons";
import InquiryForm from "./InquiryForm";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About Us | Nothing But Beauty Portal",
  description: "Rooted. Connected. Purposeful. The story and meaning behind Nothing But Beauty Portal, a digital home for Shia Muslim women.",
};

const beautyQualities: [AboutIconName, string][] = [
  ["arch", "Faith"],
  ["book", "Intellect"],
  ["leaf", "Resilience"],
  ["mountain", "Courage"],
  ["lotus", "Empowerment"],
  ["sparkle", "Purpose"],
  ["heartHands", "Service"],
];

const scatteredPlaces: [AboutIconName, string][] = [
  ["chat", "A recommendation stays in one group chat."],
  ["calendar", "An event appears on one social media page."],
  ["book", "A valuable lecture becomes difficult to find."],
  ["person", "Someone searching for guidance or support may not know where to begin."],
];

const portalFeatures: { icon: AboutIconName; title: string; copy: string; href: string }[] = [
  { icon: "chat", title: "Sanctuary", copy: "A place for thoughtful conversation, reflection, questions, shared experiences, and sisterhood.", href: "/portal/sanctuary" },
  { icon: "store", title: "Business Directory", copy: "A way to discover and support women-led businesses, professionals, and services.", href: "/portal/directory" },
  { icon: "calendar", title: "Events & Workshops", copy: "A central destination for meaningful gatherings, educational opportunities, workshops, and local initiatives.", href: "/portal/events" },
  { icon: "book", title: "Resources", copy: "A growing library of beneficial knowledge, lectures, archives, and materials worth preserving.", href: "/portal/resources" },
  { icon: "sparkle", title: "Zehra AI", copy: "A faith-conscious AI experience designed with Shia Ithna-Asheri women in mind and grounded in credible Shia resources.", href: "/portal/zehra-ai" },
];

const visionPillars: [AboutIconName, string][] = [
  ["sprig", "Rooted in faith."],
  ["people", "Strengthened through sisterhood."],
  ["sun", "Empowered through opportunity."],
  ["arch", "Connected through purpose."],
];

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="about-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>About Us</p>
          <h1 id="about-title">Rooted.<br />Connected.<br />Purposeful.</h1>
          <span className={styles.rule} aria-hidden="true" />
          <p>Nothing But Beauty Portal was created by a group of women with one shared belief:</p>
          <p className={styles.lead}>Shia women deserve something created with them in mind.</p>
          <p>A place rooted in faith, where Shia Muslim women can discover, learn, share, support one another, and move forward with confidence.</p>
          <p>An environment that strengthens identity, nurtures purpose, and empowers women through the love and teachings of the Ahlulbayt (a.s.).</p>
          <p>Here, our faith does not need to be explained or set aside. Our values are understood. Our identity is honoured. Our connection to the Ahlulbayt (a.s.) can be carried openly and proudly.</p>
          <p>Nothing But Beauty is more than a platform. It is a <strong>portal</strong> — an opening to knowledge, opportunity, sisterhood, discovery, and meaningful growth.</p>
        </div>
        <div className={styles.heroImage}>
          <Image src="/about/hero-shrine.jpg" alt="The golden-domed shrine framed by two tiled minarets" fill priority sizes="(max-width: 900px) 100vw, 42vw" />
        </div>
      </section>

      <section className={styles.meaning} aria-labelledby="meaning-title">
        <div className={styles.meaningImage}>
          <Image src="/about/meaning-floral.png" alt="" width={2048} height={768} sizes="(max-width: 900px) 160vw, 90vw" />
          <blockquote>
            <p>&ldquo;I saw nothing but beauty.&rdquo;</p>
            <span aria-hidden="true" />
          </blockquote>
        </div>
        <div className={styles.meaningCopy}>
          <p className={styles.eyebrow}>The Meaning Behind Our Name</p>
          <h2 id="meaning-title">Nothing But Beauty</h2>
          <p>The name <strong>Nothing But Beauty</strong> is inspired by the legacy of <strong>Bibi Zaynab (a.s.)</strong> and the profound meaning carried in the words:</p>
          <p className={styles.quoteLine}>&ldquo;I saw nothing but beauty.&rdquo;</p>
          <p>Her example reminds us that beauty can be found in strength, dignity, courage, faith, resilience, and unwavering purpose.</p>
          <p>For us, beauty is not simply appearance. It is:</p>
          <ul className={styles.qualities}>
            {beautyQualities.map(([icon, label]) => (
              <li key={label}><span><AboutIcon name={icon} /></span>{label}</li>
            ))}
          </ul>
          <p>It is becoming the woman Allah (s.w.t.) created us to be.</p>
          <p>We want every woman in our community to recognize her worth beyond society&apos;s expectations — to see the beauty Allah has placed within her and the purpose entrusted to her.</p>
        </div>
      </section>

      <section className={styles.why} aria-labelledby="why-title">
        <div className={styles.whyGrid}>
          <div>
            <p className={styles.eyebrow}>Why We Built It</p>
            <h2 id="why-title">A Community Already Rich With So Much</h2>
            <p>Our communities are already rich with remarkable women, businesses, knowledge, events, resources, and opportunities. Yet too often, they remain <strong>scattered</strong>.</p>
          </div>
          <ul className={styles.scattered}>
            {scatteredPlaces.map(([icon, copy]) => (
              <li key={copy}><AboutIcon name={icon} />{copy}</li>
            ))}
          </ul>
        </div>
        <div className={styles.callout}>
          <AboutIcon name="sprig" className={styles.calloutIcon} />
          <div>
            <p>The problem was never a lack of community. The problem was <strong>access and connection.</strong></p>
            <span>Nothing But Beauty Portal was created to bring these pieces together — making what already exists easier to discover, support, preserve, and strengthen.</span>
          </div>
        </div>
      </section>

      <section className={styles.building} id="mission" aria-labelledby="building-title">
        <p className={styles.eyebrow}>What We&apos;re Building</p>
        <h2 id="building-title">One Connected Digital Home for Shia Muslim Women.</h2>
        <p className={styles.buildingIntro}>A portal designed not simply to collect information, but to open doors.</p>
        <div className={styles.features}>
          {portalFeatures.map((feature) => (
            <Link className={styles.feature} href={feature.href} key={feature.title}>
              <AboutIcon name={feature.icon} />
              <h3>{feature.title}</h3>
              <p>{feature.copy}</p>
            </Link>
          ))}
        </div>
        <div className={styles.callout}>
          <AboutIcon name="sprig" className={styles.calloutIcon} />
          <div>
            <p>Our wider mission is to give women access to the tools, technology, <strong>knowledge, networks, and opportunities</strong> that <strong>empower</strong> them to <strong>move forward</strong> — without asking them to separate ambition from faith.</p>
            <span>We believe the two can strengthen one another.</span>
          </div>
        </div>
      </section>

      <section className={styles.vision} aria-labelledby="vision-title">
        <Image className={styles.visionBackground} src="/about/vision-archway.png" alt="" fill sizes="100vw" />
        <div className={styles.visionCopy}>
          <p className={styles.eyebrow}>Our Vision</p>
          <h2 id="vision-title">The Portal Is Only the Beginning.</h2>
          <p>We envision stronger women-led businesses.<br />Knowledge that is preserved rather than lost.<br />Relationships that extend beyond a screen.<br />More opportunities to learn, create, lead, serve, build, and contribute.</p>
          <p>A future where women feel confident in who they are, grounded in what they believe, and empowered to pursue the purpose Allah has placed within them.</p>
        </div>
        <ul className={styles.pillars}>
          {visionPillars.map(([icon, copy]) => (
            <li key={copy}><AboutIcon name={icon} />{copy}</li>
          ))}
        </ul>
      </section>

      <section className={styles.together} aria-labelledby="together-title">
        <Image className={styles.togetherBackground} src="/about/community-women.png" alt="Five women in hijab seen from behind, looking out over a city at sunset" fill sizes="100vw" />
        <div className={styles.togetherCopy}>
          <h2 id="together-title">The portal is the beginning.<br />The vision is community.</h2>
          <p>And while a small group of women began the conversation, this was never meant to be about us.</p>
          <p className={styles.lead}>It is about what we can build together.</p>
        </div>
      </section>

      <section className={styles.inquiry} id="inquiry">
        <header>
          <p className={styles.eyebrow}>Get In Touch</p>
          <h2>Have a Question or an Idea?</h2>
          <span>Whether you&apos;re interested in partnership, membership, community support, or simply want to say salaam, we&apos;d love to hear from you.</span>
        </header>
        <InquiryForm />
      </section>
    </main>
  );
}
