import Image from "next/image";
import globe from "../../../assets/vactor.png";
import CountUp from "../../motion/count-up";
import { revealDelay } from "../../motion/reveal";
import ui from "../shared/ui.module.css";
import styles from "./stats.module.css";

const stats = [
  {
    value: 2.4,
    decimals: 1,
    suffix: "M+",
    label: "Orders delivered",
    note: "Since launch",
  },
  {
    value: 4562,
    suffix: "+",
    label: "Active services",
    note: "Updated every week",
  },
  {
    value: 12,
    label: "Social platforms",
    note: "From Facebook to Spotify",
  },
  {
    value: 1,
    prefix: "~",
    suffix: " min",
    label: "Average start time",
    note: "Fully automated",
  },
];

/* Pin positions over the globe artwork, in % of its box */
const pins = [
  { top: "38%", left: "47%" },
  { top: "22%", left: "71%" },
  { top: "62%", left: "58%" },
  { top: "48%", left: "84%" },
  { top: "70%", left: "8%" },
];

export default function StatsSection() {
  return (
    <section aria-labelledby="stats-heading" className={styles.section}>
      <div className={ui.container}>
        <header className={styles.header} data-reveal>
          <span className={ui.eyebrow}>By the Numbers</span>
          <h2 className={ui.heading} id="stats-heading">
            Built for Volume, <span>Proven by Orders</span>
          </h2>
          <p className={ui.lead}>
            Agencies and resellers route thousands of orders through Inforisen
            every day. Here is what that looks like.
          </p>
        </header>

        <dl className={styles.stats}>
          {stats.map((stat, index) => (
            <div
              className={styles.stat}
              data-reveal
              key={stat.label}
              style={revealDelay(index, 90)}
            >
              <dt className={styles.label}>{stat.label}</dt>
              <dd className={styles.value}>
                <CountUp
                  decimals={stat.decimals}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  value={stat.value}
                />
              </dd>
              <dd className={styles.note}>{stat.note}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div aria-hidden="true" className={styles.globe} data-reveal="zoom">
        <Image alt="" className={styles.globeImage} sizes="70vw" src={globe} />
        {pins.map((pin, index) => (
          <span
            className={styles.pin}
            key={`${pin.top}-${pin.left}`}
            style={{ ...pin, animationDelay: `${index * 0.7}s` }}
          />
        ))}
      </div>
    </section>
  );
}
