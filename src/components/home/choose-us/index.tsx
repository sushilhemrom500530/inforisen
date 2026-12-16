import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import facebookReview from "../../../assets/choose-facebook.png";
import googleReview from "../../../assets/choose-google.png";
import trustpilotReview from "../../../assets/choose-trustpilot.png";
import styles from "./choose-us.module.css";

type Review = {
  platform: string;
  image: StaticImageData;
  score: string;
  count: string;
};

const reasons = [
  {
    title: "Trusted by Thousands",
    text: "Agencies, resellers and creators rely on us for daily growth.",
  },
  {
    title: "Fully Automated Panel",
    text: "Place, track and refill orders instantly from one dashboard.",
  },
  {
    title: "Reseller-Friendly API",
    text: "Connect your own panel and resell our services at your margin.",
  },
  {
    title: "Transparent Pricing",
    text: "No hidden fees. Pay only for what you order, starting at $0.01.",
  },
];

const reviews: Review[] = [
  { platform: "Google", image: googleReview, score: "4.9", count: "1,200+ reviews" },
  { platform: "Facebook", image: facebookReview, score: "4.8", count: "950+ reviews" },
  { platform: "Trustpilot", image: trustpilotReview, score: "4.9", count: "1,600+ reviews" },
];

export default function ChooseUsSection() {
  return (
    <section aria-labelledby="choose-us-heading" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.panel}>
          <div className={styles.copy}>
            <span className={styles.eyebrow}>WHY CHOOSE US</span>
            <h2 className={styles.heading} id="choose-us-heading">
              The SMM Panel Professionals
              <span>Trust to Deliver</span>
            </h2>
            <p className={styles.lead}>
              We combine speed, quality and affordability so you can focus on
              growing your brand while we handle the delivery.
            </p>

            <ul className={styles.reasons}>
              {reasons.map((reason) => (
                <li className={styles.reason} key={reason.title}>
                  <span aria-hidden="true" className={styles.check}>
                    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" viewBox="0 0 24 24">
                      <path d="m5 12 5 5 9-10" />
                    </svg>
                  </span>
                  <div>
                    <h3>{reason.title}</h3>
                    <p>{reason.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className={styles.actions}>
              <Link className={styles.primary} href="/signup">
                Start Growing Today
              </Link>
              <Link className={styles.secondary} href="/services">
                View Services
              </Link>
            </div>
          </div>

          <div className={styles.reviews}>
            <p className={styles.reviewsTitle}>Rated excellent by our customers</p>
            <ul className={styles.reviewList}>
              {reviews.map((review) => (
                <li className={styles.reviewCard} key={review.platform}>
                  <Image
                    alt={`${review.platform} five-star rating`}
                    className={styles.reviewImage}
                    sizes="(max-width: 900px) 30vw, 220px"
                    src={review.image}
                  />
                  <div className={styles.reviewMeta}>
                    <strong>{review.score}/5</strong>
                    <span>{review.count}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
