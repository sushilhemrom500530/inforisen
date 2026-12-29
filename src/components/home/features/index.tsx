import Image from "next/image";
import type { ReactNode } from "react";
import featuresArtwork from "../../../assets/best-smm-panel.png";
import { revealDelay } from "../../motion/reveal";
import ui from "../shared/ui.module.css";
import styles from "./features.module.css";

type Feature = {
  title: string;
  description: string;
  icon: ReactNode;
};

const iconProps = {
  "aria-hidden": true,
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  strokeWidth: 1.8,
  viewBox: "0 0 24 24",
};

const features: Feature[] = [
  {
    title: "Orders Start in 1 Minute",
    description: "Every order is processed automatically as soon as it is paid.",
    icon: (
      <svg {...iconProps}>
        <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
      </svg>
    ),
  },
  {
    title: "From $0.01 per 1K",
    description: "Wholesale rates on 4,562+ services, with no monthly fee.",
    icon: (
      <svg {...iconProps}>
        <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" />
        <circle cx="7.5" cy="7.5" r="1.5" />
      </svg>
    ),
  },
  {
    title: "12 Platforms",
    description: "Facebook, Instagram, TikTok, YouTube, Telegram, Spotify and more.",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </svg>
    ),
  },
  {
    title: "Live Order Tracking",
    description: "See the start count, progress and remaining amount of each order.",
    icon: (
      <svg {...iconProps}>
        <path d="M3 3v18h18" />
        <path d="m7 14 4-4 3 3 5-6" />
      </svg>
    ),
  },
  {
    title: "Refills on Drops",
    description: "Eligible services are refilled for free if the count drops.",
    icon: (
      <svg {...iconProps}>
        <path d="M21 12a9 9 0 1 1-2.6-6.4" />
        <path d="M21 3v6h-6" />
      </svg>
    ),
  },
  {
    title: "Support Tickets",
    description: "Open a ticket from your dashboard for any order or payment.",
    icon: (
      <svg {...iconProps}>
        <path d="M4 5h16v11H8l-4 4V5Z" />
      </svg>
    ),
  },
];

export default function FeaturesSection() {
  return (
    <section aria-labelledby="features-heading" className={ui.section}>
      <div className={ui.container}>
        <header className={ui.centeredHeader} data-reveal>
          <span className={ui.eyebrow}>Key Features</span>
          <h2 className={ui.heading} id="features-heading">
            What You Get with <span>Inforisen</span>
          </h2>
          <p className={ui.lead}>
            Order, track and refill social media services from one panel.
          </p>
        </header>

        <div className={styles.body}>
          <div className={styles.showcase} data-reveal="left">
            <Image
              alt="Marketer with a laptop surrounded by social media icons"
              className={styles.showcaseImage}
              sizes="(max-width: 900px) 80vw, 34vw"
              src={featuresArtwork}
            />
          </div>

          <ul className={styles.grid}>
            {features.map((feature, index) => (
              <li
                className={styles.card}
                data-reveal
                key={feature.title}
                style={revealDelay(index, 70)}
              >
                <span className={styles.icon}>{feature.icon}</span>
                <h3 className={styles.cardTitle}>{feature.title}</h3>
                <p className={styles.cardText}>{feature.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
