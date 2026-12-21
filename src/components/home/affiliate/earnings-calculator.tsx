"use client";

import { type CSSProperties, useId, useState } from "react";
import styles from "./affiliate.module.css";

type Props = {
  /** Commission paid on every referral deposit, e.g. 0.05 for 5%. */
  rate: number;
};

const money = (value: number) =>
  value.toLocaleString("en-US", {
    currency: "USD",
    maximumFractionDigits: 0,
    style: "currency",
  });

export default function EarningsCalculator({ rate }: Props) {
  const [referrals, setReferrals] = useState(25);
  const [deposit, setDeposit] = useState(60);
  const referralsId = useId();
  const depositId = useId();

  const monthly = referrals * deposit * rate;

  return (
    <div className={styles.calculator}>
      <p className={styles.calcTitle}>Estimate your commission</p>

      <div className={styles.field}>
        <div className={styles.fieldHead}>
          <label htmlFor={referralsId}>Active referrals</label>
          <output htmlFor={referralsId}>{referrals}</output>
        </div>
        <input
          className={styles.range}
          id={referralsId}
          max={200}
          min={1}
          onChange={(event) => setReferrals(Number(event.target.value))}
          style={{ "--fill": `${((referrals - 1) / 199) * 100}%` } as CSSProperties}
          type="range"
          value={referrals}
        />
      </div>

      <div className={styles.field}>
        <div className={styles.fieldHead}>
          <label htmlFor={depositId}>Avg. monthly deposit each</label>
          <output htmlFor={depositId}>{money(deposit)}</output>
        </div>
        <input
          className={styles.range}
          id={depositId}
          max={500}
          min={5}
          onChange={(event) => setDeposit(Number(event.target.value))}
          step={5}
          style={{ "--fill": `${((deposit - 5) / 495) * 100}%` } as CSSProperties}
          type="range"
          value={deposit}
        />
      </div>

      <div aria-live="polite" className={styles.result}>
        <div>
          <span>Per month</span>
          <strong>{money(monthly)}</strong>
        </div>
        <div>
          <span>Per year</span>
          <strong>{money(monthly * 12)}</strong>
        </div>
      </div>
    </div>
  );
}
