type EventSeed = {
  id: string;
  title: string;
  category: string;
  image: string;
  date: string;
  time: string;
  location: string;
  description: string;
  audience: string;
  spotsLeft: number;
  promoted?: boolean;
  tagline?: string;
};

export type EventItem = EventSeed & {
  dayName: string;
  day: string;
  month: string;
  dateLabel: string;
};

export type EventDetails = EventItem & {
  heroTitle: string;
  heroDate: string;
  heroLocation: string;
  about: string;
  heroImage: string;
  availability: string;
  registrationLabel: string;
  displayPrice: string;
  organizer: {
    name: string;
    role: string;
    avatar: string;
    phone: string;
    email: string;
  };
  formatTitle: string;
  formatDescription: string;
};

export const eventCategories = [
  "All Events",
  "Workshops",
  "Majalis & Programs",
  "Networking",
  "Retreats",
  "Youth & Family",
];

function formatEventDate(date: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en", { timeZone: "UTC", ...options }).format(new Date(`${date}T00:00:00Z`));
}

const eventSeeds: EventSeed[] = [
  {
    id: "sisterhood-high-tea",
    title: "Sisterhood High Tea",
    category: "Networking",
    image: "/events/sisterhood-high-tea.webp",
    date: "2026-11-21",
    time: "2:00 PM – 5:00 PM",
    location: "Mississauga, ON",
    description: "An elegant gathering for Muslim women featuring inspiring speakers, community connections and an exclusive preview.",
    audience: "Women Only",
    spotsLeft: 25,
    promoted: true,
    tagline: "Connect • Inspire • Grow",
  },
  {
    id: "vision-purpose-workshop",
    title: "Vision & Purpose Workshop",
    category: "Workshop",
    image: "/events/vision-purpose.png",
    date: "2026-10-31",
    time: "11:00 AM – 1:00 PM",
    location: "Islamabad, PK",
    description: "A guided workshop to help you reconnect with your goals, clarify your vision and create a faith-centered plan.",
    audience: "Women Only",
    spotsLeft: 25,
    promoted: true,
    tagline: "Reflect • Plan • Grow",
  },
  {
    id: "quran-reflection-circle",
    title: "Qur'an Reflection Circle",
    category: "Workshop",
    image: "/events/quran-reflection.png",
    date: "2026-11-14",
    time: "11:00 AM – 1:00 PM",
    location: "Islamabad, PK",
    description: "A structured circle to reflect on the lessons of the Qur'an and how it guides our daily lives.",
    audience: "Women Only",
    spotsLeft: 25,
    promoted: true,
    tagline: "Read • Reflect • Connect",
  },
  {
    id: "self-care-in-islam",
    title: "Self Care in Islam",
    category: "Workshop",
    image: "/events/self-care.png",
    date: "2026-11-28",
    time: "11:00 AM – 1:00 PM",
    location: "Islamabad, PK",
    description: "Learn practical Islamic self-care habits for your mind, body, and soul.",
    audience: "Women Only",
    spotsLeft: 25,
    promoted: true,
    tagline: "Mind • Body • Soul",
  },
  {
    id: "preparing-hearts-muharram",
    title: "Preparing Our Hearts for Muharram",
    category: "Workshop",
    image: "/shared/business-feast.png",
    date: "2026-12-05",
    time: "11:00 AM – 1:00 PM",
    location: "Islamabad, PK",
    description: "A spiritual workshop and progressive session to approach the month of Muharram with intention and gratitude.",
    audience: "Women Only",
    spotsLeft: 25,
  },
];

export const events: EventItem[] = eventSeeds.map((event) => ({
  ...event,
  dayName: formatEventDate(event.date, { weekday: "short" }).toUpperCase(),
  day: formatEventDate(event.date, { day: "2-digit" }),
  month: formatEventDate(event.date, { month: "short" }).toUpperCase(),
  dateLabel: formatEventDate(event.date, { weekday: "short", month: "short", day: "numeric", year: "numeric" }),
}));

export const promotedEvents = events.filter((event) => event.promoted);

export const upcomingEvents = [...events].sort((first, second) => first.date.localeCompare(second.date));

export const eventDetails: Record<string, EventDetails> = Object.fromEntries(
  events.map((event) => [
    event.id,
    {
      ...event,
      heroTitle: event.title,
      heroDate: `${event.dateLabel} · ${event.time}`,
      heroLocation: event.location,
      about:
        "A guided workshop to help you clarify your purpose, set intentional goals, and align your life with your values as a Muslim woman. Together we'll explore the spiritual dimensions of goal-setting.",
      heroImage: "/events/event-detail-hero.webp",
      availability: "12 spots remaining",
      registrationLabel: "Free",
      displayPrice: "$15",
      organizer: {
        name: "Sister Layla",
        role: "Host",
        avatar: "/shared/avatar-sister-amina.png",
        phone: "0000 0000000",
        email: "aminaj10@email.com",
      },
      formatTitle: "In-Person Event",
      formatDescription: `Held in ${event.location}. Venue details are shared with registered attendees.`,
    },
  ]),
) as Record<string, EventDetails>;
