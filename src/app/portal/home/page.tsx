// The previous home page is preserved in ./_previous/PreviousHomePage.tsx.
// To switch back, replace this file's contents with:
//   export { default } from "./_previous/PreviousHomePage";
import Image from "next/image";
import Link from "next/link";
import EventSpotlight from "@/components/shared/EventSpotlight";
import FeedbackButton from "@/components/shared/FeedbackButton";
import MainFooter from "@/components/shared/MainFooter";
import PromoteEventCard from "@/components/shared/PromoteEventCard";
import {
  ArrowIcon,
  BookIcon,
  BookmarkIcon,
  ChatIcon,
  HeartIcon,
  MapPinIcon,
  StoreIcon,
  UsersIcon,
} from "./_components/HomeIcons";
import SaveBusinessButton from "./_components/SaveBusinessButton";
import {
  appFeatures,
  journeyResources,
  memberName,
  memberProfile,
  nearbyBusinesses,
  recentDiscussions,
} from "./data";
import styles from "./page.module.css";

const activityIcons = {
  chat: ChatIcon,
  heart: HeartIcon,
  bookmark: BookmarkIcon,
};

export default function HomePage() {
  return (
    <>
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.greeting}>As-salamu alaykum,</p>
            <h1>
              {memberName} <HeartIcon className={styles.nameHeart} />
              <span>Welcome to Your Space</span>
            </h1>
            <p className={styles.heroText}>
              A faith-centered community created for Muslim women to connect, grow, and make a positive impact.
            </p>
          </div>

          <div className={styles.heroDevices} aria-hidden="true">
            <Image
              className={styles.backPhone}
              src="/home/phone-events.png"
              alt=""
              width={460}
              height={948}
              sizes="130px"
            />
            <Image
              className={styles.frontPhone}
              src="/home/phone-welcome.png"
              alt=""
              width={680}
              height={1146}
              sizes="180px"
            />
          </div>

          <p className={styles.heroQuote}>When women support each other, extraordinary things happen.</p>
        </section>

        <div className={styles.dashboard}>
          <div className={styles.mainColumn}>
            <EventSpotlight />

            <section className={styles.card} aria-labelledby="businesses-title">
              <header className={styles.cardHeader}>
                <h2 id="businesses-title">
                  <StoreIcon /> Featured Businesses Near You
                </h2>
                <Link href="/portal/directory">
                  View Directory <ArrowIcon />
                </Link>
              </header>

              <div className={styles.tileGrid}>
                {nearbyBusinesses.map((business) => (
                  <article className={styles.businessTile} key={business.name}>
                    <div className={styles.tileImage}>
                      <Image src={business.image} alt="" fill sizes="(max-width: 760px) 50vw, 180px" />
                    </div>
                    <div className={styles.businessBody}>
                      <h3>
                        <Link href="/portal/directory">{business.name}</Link>
                      </h3>
                      <p>{business.category}</p>
                      <div className={styles.businessFooter}>
                        <span>
                          <MapPinIcon /> {business.location}
                        </span>
                        <SaveBusinessButton className={styles.saveButton} businessName={business.name} />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className={styles.card} aria-labelledby="discussions-title">
              <header className={styles.cardHeader}>
                <h2 id="discussions-title">
                  <ChatIcon /> Sanctuary — Recent Discussions
                </h2>
                <Link href="/portal/sanctuary">
                  View Sanctuary <ArrowIcon />
                </Link>
              </header>

              <ul className={styles.discussionList}>
                {recentDiscussions.map((discussion) => (
                  <li key={discussion.title}>
                    <Image src={discussion.avatar} alt="" width={40} height={40} />
                    <Link href="/portal/sanctuary">{discussion.title}</Link>
                    <span>{discussion.category}</span>
                    <span className={styles.discussionStat}>
                      <HeartIcon /> {discussion.likes}
                    </span>
                    <span className={styles.discussionStat}>
                      <ChatIcon /> {discussion.comments}
                    </span>
                    <time>{discussion.age}</time>
                  </li>
                ))}
              </ul>
            </section>

            <section className={styles.card} aria-labelledby="resources-title">
              <header className={styles.cardHeader}>
                <h2 id="resources-title">
                  <BookIcon /> Resources for Your Journey
                </h2>
                <Link href="/portal/resources">
                  View Resources <ArrowIcon />
                </Link>
              </header>

              <div className={styles.tileGrid}>
                {journeyResources.map((resource) => (
                  <Link className={styles.resourceTile} href="/portal/resources" key={resource.title}>
                    <div className={styles.tileImage}>
                      <Image src={resource.image} alt="" fill sizes="(max-width: 760px) 50vw, 180px" />
                    </div>
                    <span>
                      {resource.title} <ArrowIcon />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          <aside className={styles.sideColumn} aria-label="Community highlights">
            <section className={styles.profileCard} aria-label="Your profile">
              <div className={styles.profileIdentity}>
                <Image src={memberProfile.avatar} alt="" width={72} height={72} />
                <div>
                  <h2>{memberProfile.name}</h2>
                  <span>{memberProfile.badge}</span>
                </div>
              </div>

              <div className={styles.profileProgress}>
                <p>Profile Completion</p>
                <div>
                  <span aria-hidden="true"><i style={{ width: `${memberProfile.completion}%` }} /></span>
                  <strong>{memberProfile.completion}%</strong>
                </div>
              </div>
              <Link className={styles.profileLink} href="/dashboard/profile/edit">
                Complete Your Profile <ArrowIcon />
              </Link>

              <h3>Your Activity</h3>
              <ul className={styles.activityList}>
                {memberProfile.activity.map((item) => {
                  const ActivityIcon = activityIcons[item.icon];
                  return (
                    <li key={item.label}>
                      <ActivityIcon /> {item.label} <strong>{item.value}</strong>
                    </li>
                  );
                })}
              </ul>
              <Link className={styles.profileLink} href="/dashboard/profile/edit">
                View My Profile <ArrowIcon />
              </Link>
            </section>

            <section className={`${styles.sideCard} ${styles.darkCard} ${styles.quoteCard}`}>
              <p className={styles.eyebrow}>Quote of the Day</p>
              <blockquote>“Stand firm in who you are, even when the world expects you to shrink.”</blockquote>
              <p className={styles.quoteSource}>— Inspired by Bibi Zainab (AS)</p>
              <Link className={styles.goldButton} href="/portal/zehra-ai">
                Reflect with Zehra AI <ArrowIcon />
              </Link>
              <Image className={styles.sideFloral} src="/sanctuary/sanctuary-floral-corner.png" alt="" width={150} height={150} />
            </section>

            <PromoteEventCard />

            <section className={`${styles.sideCard} ${styles.memberCard}`}>
              <h2>Become a<br />Business Member</h2>
              <p>Get more visibility, connect with your ideal audience, and grow your impact.</p>
              <Link className={styles.goldButton} href="/portal/join-community">
                Learn More
              </Link>
            </section>

            <section className={`${styles.sideCard} ${styles.lightCard}`}>
              <h2>
                <HeartIcon /> Support Our Cause
              </h2>
              <p>Help us continue building a space that uplifts, empowers, and supports Muslim women everywhere.</p>
              <Link className={styles.goldButton} href="/portal/about#inquiry">
                Make a Contribution <ArrowIcon />
              </Link>
              <div className={styles.sideImage}>
                <Image src="/dashboard/saved/product-gold.png" alt="" fill sizes="150px" />
              </div>
            </section>
          </aside>
        </div>

        <section className={styles.appBanner} aria-labelledby="app-title">
          <div className={styles.appCopy}>
            <p>The Nothing But Beauty Portal App</p>
            <h2 id="app-title">A Sisterhood In Your Hands</h2>
            <p>
              Download the app to stay connected to events, women-led businesses, trusted resources, and a growing
              global sisterhood. Invite other sisters and help our community flourish together.
            </p>
            <div className={styles.appActions}>
              <FeedbackButton className={styles.goldButton} feedback="The app is coming soon." type="button">
                Download the App <ArrowIcon />
              </FeedbackButton>
              <a
                className={styles.inviteButton}
                href="mailto:?subject=Join%20me%20on%20Nothing%20But%20Beauty%20Portal&body=Sister%2C%20I%20would%20love%20for%20you%20to%20join%20our%20community%20on%20Nothing%20But%20Beauty%20Portal."
              >
                <UsersIcon /> Invite a Sister
              </a>
            </div>
            <div className={styles.storeButtons}>
              <button type="button" title="Coming soon">
                <Image className={styles.appleLogo} src="/auth/apple.png" alt="" width={18} height={23} />
                <span>
                  <small>Download on the</small> App Store
                </span>
              </button>
              <button type="button" title="Coming soon">
                <Image src="/auth/google.png" alt="" width={22} height={22} />
                <span>
                  <small>Get it on</small> Google Play
                </span>
              </button>
            </div>
          </div>
          <ul className={styles.appFeatures}>
            {appFeatures.map((feature) => (
              <li key={feature.label}>
                <Link href={feature.href}>
                  <Image src={feature.icon} alt="" width={42} height={42} />
                  {feature.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className={styles.appScript} aria-hidden="true">
            Share the beauty.
            <br />
            Grow together.
          </p>
        </section>
      </main>
      <MainFooter />
    </>
  );
}
