import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import featuresArtwork from "../../../assets/best-smm-panel.png";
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
    title: "Instant Delivery",
    description:
      "Orders start within 1 minute of payment, fully automated around the clock.",
    icon: (
      <svg {...iconProps}>
        <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
      </svg>
    ),
  },
  {
    title: "Lowest Prices",
    description:
      "Services starting at $0.01 per 1K, so every budget can scale fast.",
    icon: (
      <svg {...iconProps}>
        <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" />
        <circle cx="7.5" cy="7.5" r="1.5" />
      </svg>
    ),
  },
  {
    title: "Secure Payments",
    description:
      "Encrypted checkout with trusted local and international payment methods.",
    icon: (
      <svg {...iconProps}>
        <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Real Engagement",
    description:
      "High-quality followers, likes and views that keep your profile credible.",
    icon: (
      <svg {...iconProps}>
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
      </svg>
    ),
  },
  {
    title: "Refill Guarantee",
    description:
      "Automatic refills on eligible services if any drop happens after delivery.",
    icon: (
      <svg {...iconProps}>
        <path d="M21 12a9 9 0 1 1-2.6-6.4" />
        <path d="M21 3v6h-6" />
      </svg>
    ),
  },
  {
    title: "24/7 Support",
    description:
      "A dedicated team ready to help through live chat and ticket support.",
    icon: (
      <svg {...iconProps}>
        <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
        <path d="M4 14h3v5H5a1 1 0 0 1-1-1v-4ZM20 14h-3v5h2a1 1 0 0 0 1-1v-4Z" />
      </svg>
    ),
  },
];

const stats = [
  { value: "4,562+", label: "Services" },
  { value: "2.4M+", label: "Orders Delivered" },
  { value: "12", label: "Platforms" },
];

export default function FeaturesSection() {
  return (
    <section aria-labelledby="features-heading" className={styles.features}>
      <div aria-hidden="true" className={styles.stars} />

      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>KEY FEATURES</span>
          <h2 className={styles.heading} id="features-heading">
            Everything You Need to
            <span> Grow Faster</span>
          </h2>
          <p className={styles.lead}>
            Powerful tools, unbeatable prices and reliable delivery — built to
            help creators, agencies and brands scale across every platform.
          </p>
        </header>

        <div className={styles.body}>
          <div className={styles.showcase}>
            <div aria-hidden="true" className={styles.showcaseGlow} />
            <Image
              alt="Marketer growing social media engagement with Inforisen"
              className={styles.showcaseImage}
              sizes="(max-width: 900px) 80vw, 480px"
              src={featuresArtwork}
            />
            <dl className={styles.stats}>
              {stats.map((stat) => (
                <div className={styles.stat} key={stat.label}>
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={styles.content}>
            <ul className={styles.grid}>
              {features.map((feature) => (
                <li className={styles.card} key={feature.title}>
                  <span className={styles.icon}>{feature.icon}</span>
                  <h3 className={styles.cardTitle}>{feature.title}</h3>
                  <p className={styles.cardText}>{feature.description}</p>
                </li>
              ))}
            </ul>

            <Link className={styles.cta} href="/signup">
              Get Started Now
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
