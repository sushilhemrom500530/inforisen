import Image from "next/image";
import Link from "next/link";
import artwork from "../../../assets/most-ask.jpg";
import { revealDelay } from "../../motion/reveal";
import { ArrowRightIcon, PlusIcon } from "../shared/icons";
import ui from "../shared/ui.module.css";
import styles from "./faq.module.css";

const faqs = [
  {
    question: "Is it safe to use Inforisen on my account?",
    answer:
      "We never ask for your password. Every service only needs a public link or username, so your login details stay with you. For new accounts we recommend smaller orders or drip-feed delivery so growth looks natural.",
  },
  {
    question: "How quickly does an order start?",
    answer:
      "Most orders start within a minute of payment because processing is fully automatic. Each service lists its own start time and speed, so you know what to expect before you order.",
  },
  {
    question: "What happens if my followers or likes drop?",
    answer:
      "Services marked with a refill badge come with a refill period. If the count drops during that period, press the Refill button on the order and we top it back up at no cost.",
  },
  {
    question: "Which payment methods can I use?",
    answer:
      "bKash, Nagad, Rocket, Upay and other local wallets, plus Visa, Mastercard, American Express and UnionPay cards. Deposits are added to your balance as soon as the payment is confirmed.",
  },
  {
    question: "Can I resell your services through my own panel?",
    answer:
      "Yes. Generate an API key from your dashboard and connect it to any panel that supports the standard SMM API. You set your own prices and orders are passed to us automatically.",
  },
  {
    question: "What if an order can't be completed?",
    answer:
      "If a service can't deliver the full amount, the order is marked partial and the undelivered part is refunded to your balance automatically. You can use it right away on another order.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function FaqSection() {
  return (
    <section aria-labelledby="faq-heading" className={styles.section} id="faq">
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
        type="application/ld+json"
      />

      <div className={`${ui.container} ${styles.layout}`}>
        <aside className={styles.aside} data-reveal="left">
          <span className={ui.eyebrow}>FAQ</span>
          <h2 className={ui.heading} id="faq-heading">
            Questions We <span>Get Every Day</span>
          </h2>
          <p className={ui.lead}>
            Short answers to what new customers ask most. For anything else,
            open a ticket and a real person will reply.
          </p>

          <div className={styles.help}>
            <Image
              alt=""
              className={styles.helpImage}
              placeholder="blur"
              sizes="(max-width: 900px) 90vw, 30vw"
              src={artwork}
            />
            <div className={styles.helpBody}>
              <p className={styles.helpTitle}>Still not sure?</p>
              <p className={styles.helpText}>
                Tell us what you want to grow and we&apos;ll point you to the
                right service.
              </p>
              <Link className={ui.primary} href="/contact">
                Talk to Support
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </aside>

        <div className={styles.list}>
          {faqs.map((faq, index) => (
            <details
              className={styles.item}
              data-reveal
              key={faq.question}
              name="faq"
              open={index === 0}
              style={revealDelay(index, 70)}
            >
              <summary className={styles.question}>
                <span>{faq.question}</span>
                <span aria-hidden="true" className={styles.toggle}>
                  <PlusIcon />
                </span>
              </summary>
              <p className={styles.answer}>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
