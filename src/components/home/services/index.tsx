import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { revealDelay } from "../../motion/reveal";
import styles from "./services.module.css";

type Platform = {
  name: string;
  slug: string;
  brand: string;
  services: number;
  price: string;
  tags: string[];
  icon: ReactNode;
};

const brandIcon = {
  "aria-hidden": true,
  fill: "currentColor",
  viewBox: "0 0 24 24",
};

const platforms: Platform[] = [
  {
    name: "Facebook",
    slug: "facebook",
    brand: "#1877f2",
    services: 640,
    price: "$0.01",
    tags: ["Page Likes", "Followers", "Post Reactions"],
    icon: (
      <svg {...brandIcon}>
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    slug: "instagram",
    brand: "#e4405f",
    services: 820,
    price: "$0.02",
    tags: ["Followers", "Likes", "Reel Views"],
    icon: (
      <svg aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <rect height="18" rx="5" width="18" x="3" y="3" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" fill="currentColor" r="1" stroke="none" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    slug: "tiktok",
    brand: "#f5f5f5",
    services: 560,
    price: "$0.01",
    tags: ["Followers", "Likes", "Video Views"],
    icon: (
      <svg {...brandIcon}>
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    slug: "youtube",
    brand: "#ff0033",
    services: 480,
    price: "$0.30",
    tags: ["Subscribers", "Views", "Watch Hours"],
    icon: (
      <svg {...brandIcon}>
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "Telegram",
    slug: "telegram",
    brand: "#26a5e4",
    services: 390,
    price: "$0.02",
    tags: ["Members", "Post Views", "Reactions"],
    icon: (
      <svg {...brandIcon}>
        <path d="M21.5 4.5 2.8 11.7c-.9.4-.9 1.6.1 1.9l4.6 1.4 1.8 5.6c.2.7 1.1.9 1.6.4l2.6-2.5 4.9 3.6c.6.4 1.4.1 1.6-.6l3.3-15.6c.2-.9-.7-1.7-1.6-1.4ZM9.6 14.6l8.6-7.4-6.9 8.6-.3 3.3-1.4-4.5Z" />
      </svg>
    ),
  },
  {
    name: "X (Twitter)",
    slug: "twitter",
    brand: "#f5f5f5",
    services: 310,
    price: "$0.05",
    tags: ["Followers", "Likes", "Reposts"],
    icon: (
      <svg {...brandIcon}>
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
      </svg>
    ),
  },
  {
    name: "Spotify",
    slug: "spotify",
    brand: "#1ed760",
    services: 180,
    price: "$0.20",
    tags: ["Plays", "Followers", "Monthly Listeners"],
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <circle cx="12" cy="12" fill="currentColor" r="11" />
        <path
          d="M6.8 9.4c3.6-1 7.8-.6 10.6 1.1M7.3 12.7c2.9-.8 6.3-.4 8.6 1M7.9 15.8c2.3-.6 4.7-.3 6.6.8"
          fill="none"
          stroke="#121010"
          strokeLinecap="round"
          strokeWidth="1.7"
        />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    slug: "linkedin",
    brand: "#0a66c2",
    services: 140,
    price: "$0.60",
    tags: ["Connections", "Followers", "Post Likes"],
    icon: (
      <svg {...brandIcon}>
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.85 1.637-1.75 3.37-1.75 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

export default function ServicesSection() {
  return (
    <section aria-labelledby="services-heading" className={styles.section}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.headerCopy} data-reveal>
            <span className={styles.eyebrow}>Our Services</span>
            <h2 className={styles.heading} id="services-heading">
              Services for Every <span>Social Platform</span>
            </h2>
            <p className={styles.lead}>
              Followers, likes, views and more, delivered automatically at
              wholesale prices.
            </p>
          </div>
          <Link className={styles.secondary} href="/services">
            View All Services
            <svg
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </header>

        <ul className={styles.grid}>
          {platforms.map((platform, index) => (
            <li data-reveal key={platform.slug} style={revealDelay(index % 4, 80)}>
              <Link
                aria-label={`${platform.name} services, starting from ${platform.price} per 1,000`}
                className={styles.card}
                href={`/services?platform=${platform.slug}`}
                style={{ "--brand": platform.brand } as CSSProperties}
              >
                <div className={styles.cardTop}>
                  <span className={styles.icon}>{platform.icon}</span>
                  <span className={styles.count}>
                    {platform.services}+ services
                  </span>
                </div>

                <h3 className={styles.cardTitle}>{platform.name}</h3>

                <ul className={styles.tags}>
                  {platform.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>

                <div className={styles.cardFooter}>
                  <p className={styles.price}>
                    <span>From</span> {platform.price}
                    <span>/1K</span>
                  </p>
                  <span aria-hidden="true" className={styles.arrow}>
                    <svg
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <p className={styles.note} data-reveal="fade">
          Plus Threads, Discord, Twitch, SoundCloud and more —{" "}
          <Link href="/services">browse all 4,562+ services</Link>.
        </p>
      </div>
    </section>
  );
}
