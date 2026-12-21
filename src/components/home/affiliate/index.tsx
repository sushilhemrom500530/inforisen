import Image from "next/image";
import Link from "next/link";
import artwork from "../../../assets/earn-money.png";
import { ArrowRightIcon } from "../shared/icons";
import ui from "../shared/ui.module.css";
import styles from "./affiliate.module.css";
import EarningsCalculator from "./earnings-calculator";

/* Keep in sync with the affiliate terms page. */
const COMMISSION_RATE = 0.05;

const steps = [
  { title: "Share your link", text: "Find it in Dashboard → Affiliates." },
  { title: "They top up", text: "Any deposit, any payment method." },
  { title: "You get paid", text: "Commission lands in your balance." },
];

export default function AffiliateSection() {
  return (
    <section aria-labelledby="affiliate-heading" className={styles.section}>
      <div className={ui.container}>
        <div className={styles.panel}>
          <div className={styles.artwork} data-reveal="left">
            <Image
              alt="Smiling marketer next to a referral network illustration"
              className={styles.artworkImage}
              sizes="(max-width: 900px) 70vw, 30vw"
              src={artwork}
            />
          </div>

          <div className={styles.copy}>
            <div data-reveal>
              <span className={ui.eyebrow}>Affiliate Program</span>
              <h2 className={ui.heading} id="affiliate-heading">
                Earn <span>{COMMISSION_RATE * 100}% for Life</span> on Every
                Referral
              </h2>
              <p className={ui.lead}>
                Invite other marketers to Inforisen and earn a commission on
                every deposit they make, for as long as they use the panel.
              </p>
            </div>

            <ol className={styles.steps} data-reveal>
              {steps.map((step, index) => (
                <li key={step.title}>
                  <span aria-hidden="true">{index + 1}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className={styles.calcWrap} data-reveal>
              <EarningsCalculator rate={COMMISSION_RATE} />
              <Link className={`${ui.primary} ${styles.cta}`} href="/affiliates">
                Get Your Referral Link
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
