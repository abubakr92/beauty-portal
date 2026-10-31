export const memberName = "Amina";

export const memberProfile = {
  name: `Sister ${memberName}`,
  badge: "Founding Member",
  avatar: "/shared/avatar-sister-amina.png",
  completion: 80,
  activity: [
    { label: "Comments", value: 8, icon: "chat" },
    { label: "Likes Received", value: 24, icon: "heart" },
    { label: "Saved Posts", value: 15, icon: "bookmark" },
    { label: "Discussions Started", value: 3, icon: "chat" },
  ],
} as const;

export const recentDiscussions = [
  {
    title: "How do I stay consistent with my Deen during busy days?",
    category: "Faith & Reflections",
    likes: 32,
    comments: 18,
    age: "2h ago",
    avatar: "/sanctuary/avatar-sister-noor.png",
  },
  {
    title: "Balancing motherhood, work, and personal growth",
    category: "Motherhood",
    likes: 28,
    comments: 14,
    age: "4h ago",
    avatar: "/sanctuary/avatar-sister-hana.png",
  },
  {
    title: "Starting a business while trusting in Allah's plan",
    category: "Business & Careers",
    likes: 26,
    comments: 11,
    age: "6h ago",
    avatar: "/shared/avatar-sister-amina.png",
  },
  {
    title: "Recommended books for spiritual growth",
    category: "Personal Growth",
    likes: 19,
    comments: 9,
    age: "8h ago",
    avatar: "/sanctuary/avatar-admin-welcome.png",
  },
];

export const nearbyBusinesses = [
  {
    name: "Pure Radiance Skincare",
    category: "Beauty & Skincare",
    location: "Toronto, ON",
    image: "/dashboard/saved/product-gold.png",
  },
  {
    name: "Modest & Co.",
    category: "Modest Fashion",
    location: "Mississauga, ON",
    image: "/shared/business-lantern-sky.png",
  },
  {
    name: "Blessed Blooms",
    category: "Event Decor",
    location: "Brampton, ON",
    image: "/sanctuary/post-morning.png",
  },
  {
    name: "Elevate With Amina",
    category: "Coaching & Development",
    location: "Toronto, ON",
    image: "/sanctuary/post-books.png",
  },
];

export const journeyResources = [
  { title: "Faith & Spirituality", image: "/resources/collection-lantern.webp" },
  { title: "Personal Growth", image: "/resources/resource-journal.webp" },
  { title: "Wellness & Self Care", image: "/events/self-care.png" },
  { title: "Business & Career", image: "/directory/listing-plants-books.png" },
];

export const appFeatures = [
  { label: "Events", icon: "/home/feature-events.svg", href: "/portal/events" },
  { label: "Businesses", icon: "/home/feature-directory.svg", href: "/portal/directory" },
  { label: "Resources", icon: "/home/feature-resources.svg", href: "/portal/resources" },
  { label: "Community", icon: "/home/feature-sanctuary.svg", href: "/portal/sanctuary" },
];
