import Image from "next/image";
import Link from "next/link";
import bannerArtwork from "../../../assets/banner-inforisen.png";
import styles from "./banner.module.css";

export default function BannerSection() {
  return (
    <section className={styles.banner}>
      <div aria-hidden="true" className={styles.dome} />
      <div aria-hidden="true" className={styles.globe} />

      <div className={styles.content}>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>World&apos;s #1 SMM PANEL</span>
          <h1 className={styles.heading}>
            World&apos;s Best and
            <span>Cheapest SMM Panel</span>
            Services Provider
          </h1>
          <p className={styles.description}>
            4,562+ services across 12 platforms. 2.4M+ orders delivered.
            Starting at $0.01/1K. Orders begin in 1 minute.
          </p>
          <p className={styles.offer}>
            Special Offer: Deposit $100 and get a 5% Bonus instantly.
          </p>
          <div className={styles.actions}>
            <Link className={styles.signIn} href="/signin">
              <span aria-hidden="true" className={styles.lock} />
              Sign In
            </Link>
            <Link className={styles.createAccount} href="/signup">
              Create An Account
            </Link>
          </div>
        </div>

        <div className={styles.artwork}>
          <Image
            alt="Inforisen social media marketing growth illustration"
            className={styles.artworkImage}
            priority
            sizes="(max-width: 640px) 90vw, (max-width: 900px) 48vw, 560px"
            src={bannerArtwork}
          />
        </div>
      </div>
    </section>
  );
}