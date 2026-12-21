import Link from "next/link";
import { revealDelay } from "../../motion/reveal";
import { ArrowRightIcon } from "../shared/icons";
import ui from "../shared/ui.module.css";
import styles from "./audience.module.css";

const audiences = [
  {
    title: "Resellers & Panel Owners",
    text: "Connect our API to your own panel, set your own margins and let orders pass through automatically. No manual work per order.",
    tags: ["API v2", "Bulk orders", "Wholesale rates"],
  },
  {
    title: "Agencies & Freelancers",
    text: "Give client campaigns a running start, handle many accounts from one dashboard and share clear order history at the end of the month.",
    tags: ["Drip-feed", "Order history", "Mass order"],
  },
  {
    title: "Creators & Small Businesses",
    text: "A new page, channel or product launch needs an early push. Start with a small order and scale only what works.",
    tags: ["Low minimums", "Free refills", "Ticket support"],
  },
];

export default function AudienceSection() {
  return (
    <section aria-labelledby="audience-heading" className={styles.section}>
      <div className={`${ui.container} ${styles.layout}`}>
        <header className={styles.header} data-reveal="left">
          <span className={ui.eyebrow}>Who It&apos;s For</span>
          <h2 className={ui.heading} id="audience-heading">
            One Panel, <span>Three Kinds of Growth</span>
          </h2>
          <p className={ui.lead}>
            Whether you resell, manage clients or grow your own brand, the
            tools are the same and the prices don&apos;t change with volume.
          </p>
          <Link className={`${ui.secondary} ${styles.link}`} href="/api">
            Read the API Docs
            <ArrowRightIcon />
          </Link>
        </header>

        <ol className={styles.list}>
          {audiences.map((audience, index) => (
            <li
              className={styles.item}
              data-reveal
              key={audience.title}
              style={revealDelay(index, 110)}
            >
              <span aria-hidden="true" className={styles.index}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className={styles.title}>{audience.title}</h3>
                <p className={styles.text}>{audience.text}</p>
                <ul className={styles.tags}>
                  {audience.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
