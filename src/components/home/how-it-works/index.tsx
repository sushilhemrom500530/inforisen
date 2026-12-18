import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./how-it-works.module.css";

type Step = {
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

const steps: Step[] = [
  {
    title: "Create an Account",
    description: "Sign up free with your email. No card or monthly plan needed.",
    icon: (
      <svg {...iconProps}>
        <circle cx="10" cy="8" r="4" />
        <path d="M3 20a7 7 0 0 1 11.5-5.4" />
        <path d="M19 15v6M16 18h6" />
      </svg>
    ),
  },
  {
    title: "Add Funds",
    description: "Top up with bKash, Nagad, Rocket, Visa or Mastercard in seconds.",
    icon: (
      <svg {...iconProps}>
        <rect height="14" rx="2" width="19" x="2.5" y="5" />
        <path d="M2.5 10h19M6.5 15h3" />
      </svg>
    ),
  },
  {
    title: "Place Your Order",
    description: "Pick a service, paste your link and set the quantity you need.",
    icon: (
      <svg {...iconProps}>
        <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L21 8H6" />
        <circle cx="9" cy="20" r="1.2" />
        <circle cx="18" cy="20" r="1.2" />
      </svg>
    ),
  },
  {
    title: "Watch It Grow",
    description: "Delivery starts within a minute. Track progress live from your dashboard.",
    icon: (
      <svg {...iconProps}>
        <path d="M3 17 9 11l4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
  },
];

export default function HowItWorksSection() {
  return (
    <section aria-labelledby="how-it-works-heading" className={styles.section}>
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>How It Works</span>
          <h2 className={styles.heading} id="how-it-works-heading">
            Start Growing in <span>4 Simple Steps</span>
          </h2>
          <p className={styles.lead}>
            From sign-up to your first delivered order in just a few minutes.
          </p>
        </header>

        <ol className={styles.steps}>
          {steps.map((step, index) => (
            <li className={styles.step} key={step.title}>
              <div className={styles.stepTop}>
                <span className={styles.icon}>{step.icon}</span>
                <span aria-hidden="true" className={styles.number}>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepText}>{step.description}</p>
            </li>
          ))}
        </ol>

        <div className={styles.cta}>
          <div>
            <p className={styles.ctaTitle}>Ready to place your first order?</p>
            <p className={styles.ctaText}>
              Join thousands of resellers and creators already growing with
              Inforisen.
            </p>
          </div>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/signup">
              Get Started Free
            </Link>
            <Link className={styles.secondary} href="/services">
              View Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
