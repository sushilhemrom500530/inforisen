import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import facebookReview from "../../../assets/choose-facebook.png";
import googleReview from "../../../assets/choose-google.png";
import trustpilotReview from "../../../assets/choose-trustpilot.png";
import { revealDelay } from "../../motion/reveal";
import ui from "../shared/ui.module.css";
import styles from "./choose-us.module.css";

const reasons = [
  {
    title: "Reseller API",
    text: "Connect your own panel and resell every service at your price.",
  },
  {
    title: "Local Payments",
    text: "Add funds with bKash, Nagad, Rocket, Visa or Mastercard.",
  },
  {
    title: "No Hidden Fees",
    text: "The price on the service list is the price you pay.",
  },
  {
    title: "5% Deposit Bonus",
    text: "Deposit $100 or more and get 5% added to your balance.",
  },
];

const reviews: { platform: string; image: StaticImageData }[] = [
  { platform: "Google", image: googleReview },
  { platform: "Facebook", image: facebookReview },
  { platform: "Trustpilot", image: trustpilotReview },
];

export default function ChooseUsSection() {
  return (
    <section aria-labelledby="choose-us-heading" className={styles.section}>
      <div className={ui.container}>
        <div className={styles.panel} data-reveal="zoom">
          <div className={styles.copy}>
            <span className={ui.eyebrow}>Why Choose Us</span>
            <h2 className={ui.heading} id="choose-us-heading">
              Why Resellers Choose <span>Inforisen</span>
            </h2>

            <ul className={styles.reasons}>
              {reasons.map((reason, index) => (
                <li
                  className={styles.reason}
                  data-reveal
                  key={reason.title}
                  style={revealDelay(index, 90, 250)}
                >
                  <span aria-hidden="true" className={styles.check}>
                    <svg
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.4"
                      viewBox="0 0 24 24"
                    >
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
              <Link className={ui.primary} href="/signup">
                Create An Account
              </Link>
              <Link className={ui.secondary} href="/services">
                View Services
              </Link>
            </div>
          </div>

          <div className={styles.reviews} data-reveal="right" style={revealDelay(0, 0, 200)}>
            <p className={styles.reviewsTitle}>Reviewed on</p>
            <ul className={styles.reviewList}>
              {reviews.map((review) => (
                <li key={review.platform}>
                  <Image
                    alt={`${review.platform} reviews`}
                    className={styles.reviewImage}
                    sizes="(max-width: 900px) 30vw, 16vw"
                    src={review.image}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
