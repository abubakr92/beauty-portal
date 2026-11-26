import type { SVGProps } from "react";

export type AboutIconName =
  | "arch"
  | "book"
  | "leaf"
  | "mountain"
  | "lotus"
  | "sparkle"
  | "heartHands"
  | "chat"
  | "calendar"
  | "person"
  | "store"
  | "sprig"
  | "people"
  | "sun";

const paths: Record<AboutIconName, React.ReactNode> = {
  arch: <><path d="M6 21V11a6 6 0 0 1 12 0v10" /><path d="M9.5 21v-7a2.5 2.5 0 0 1 5 0v7" /><path d="M4 21h16" /></>,
  book: <><path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5Z" /><path d="M12 6.5v13" /></>,
  leaf: <><path d="M5 19c8 0 14-6 14-14C11 5 5 11 5 19Z" /><path d="M5 19 13 11" /><path d="M9 15h4M11 13v-3" /></>,
  mountain: <><path d="m3 19 6.5-11 4 6.5 2.5-3.5L21 19H3Z" /><path d="m7.6 11.3 1.9 1.7 2-1.7" /></>,
  lotus: <><path d="M12 18c-2.5-2-3.5-4.5-3.5-7S10 6.5 12 5c2 1.5 3.5 3.5 3.5 6s-1 5-3.5 7Z" /><path d="M8.7 9.5C6.5 8.8 4.5 9 3 9.5c.5 4.5 4 8.5 9 8.5" /><path d="M15.3 9.5c2.2-.7 4.2-.5 5.7 0-.5 4.5-4 8.5-9 8.5" /></>,
  sparkle: <><path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7Z" /><path d="M19 16.5c.2 1.4.8 2 2.2 2.2-1.4.2-2 .8-2.2 2.2-.2-1.4-.8-2-2.2-2.2 1.4-.2 2-.8 2.2-2.2Z" /></>,
  heartHands: <><path d="M12 10.5c-1.2-1.8-4-1.5-4 .8 0 1.8 2.3 3.3 4 4.7 1.7-1.4 4-2.9 4-4.7 0-2.3-2.8-2.6-4-.8Z" /><path d="M3 13.5 6.5 17c1 1 2.2 1.5 3.5 1.5H12" /><path d="M21 13.5 17.5 17c-1 1-2.2 1.5-3.5 1.5H12" /><path d="M3 13.5V9M21 13.5V9" /></>,
  chat: <><path d="M4 12a8 7 0 1 1 3.5 5.8L4 19l1.2-3.2A6.5 6.5 0 0 1 4 12Z" /><path d="M8.5 12h.01M12 12h.01M15.5 12h.01" /></>,
  calendar: <><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 9.5h17M8 3v4M16 3v4" /><path d="M8 13h.01M12 13h.01M16 13h.01M8 16.5h.01M12 16.5h.01" /></>,
  person: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.8-3.7 3.5-6 7-6s6.2 2.3 7 6" /></>,
  store: <><path d="M4 9.5 5.5 4h13L20 9.5" /><path d="M4 9.5c0 1.4 1.1 2.5 2.7 2.5s2.6-1.1 2.6-2.5c0 1.4 1.1 2.5 2.7 2.5s2.7-1.1 2.7-2.5c0 1.4 1 2.5 2.6 2.5S20 10.9 20 9.5" /><path d="M5.5 12v8h13v-8" /><path d="M10 20v-4.5h4V20" /></>,
  sprig: <><path d="M12 21V6" /><path d="M12 9c-1.5-2.5-4-3.5-6-3 0 2.5 2.5 4.5 6 4.5" /><path d="M12 13c1.5-2.5 4-3.5 6-3 0 2.5-2.5 4.5-6 4.5" /><path d="M12 17c-1.5-2.5-4-3.5-6-3 0 2.5 2.5 4.5 6 4.5" /><path d="M12 6c-.8-1.2-.8-2.4 0-3.5.8 1.1.8 2.3 0 3.5Z" /></>,
  people: <><circle cx="9" cy="8" r="3" /><path d="M3 19c.6-3.2 2.9-5 6-5s5.4 1.8 6 5" /><path d="M15 5.3a3 3 0 0 1 0 5.4" /><path d="M17 14.3c2.1.5 3.5 2.1 4 4.7" /></>,
  sun: <><circle cx="12" cy="12" r="3.5" /><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8" /></>,
};

export default function AboutIcon({ name, ...props }: { name: AboutIconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
