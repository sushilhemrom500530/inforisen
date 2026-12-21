import Image from "next/image";
import { cacheLife } from "next/cache";
import Link from "next/link";
import arc from "../assets/ellips.png";
import wordmark from "../assets/footer-company-logo.png";
import styles from "./footer.module.css";

const columns = [
  {
    title: "Platform",
    links: [
      { label: "All Services", href: "/services" },
      { label: "API for Resellers", href: "/api" },
      { label: "Affiliate Program", href: "/affiliates" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Popular",
    links: [
      { label: "Instagram Followers", href: "/services?platform=instagram" },
      { label: "TikTok Views", href: "/services?platform=tiktok" },
      { label: "YouTube Subscribers", href: "/services?platform=youtube" },
      { label: "Facebook Page Likes", href: "/services?platform=facebook" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
];

/* The copyright year only needs to refresh occasionally. */
async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className={styles.footer}>
      {/* Closing call to action */}
      <section aria-labelledby="footer-cta-heading" className={styles.cta}>
        <Image
          alt=""
          aria-hidden="true"
          className={styles.arc}
          sizes="90vw"
          src={arc}
        />
        <div className={styles.ctaInner} data-reveal>
          <h2 className={styles.ctaHeading} id="footer-cta-heading">
            Your first order is
            <span> about a minute away</span>
          </h2>
          <p className={styles.ctaText}>
            Create a free account, add funds with bKash or card, and watch it
            start. No subscription, no minimum spend.
          </p>
          <div className={styles.ctaActions}>
            <Link className={styles.primary} href="/signup">
              Create An Account
            </Link>
            <Link className={styles.secondary} href="/services">
              Browse Services
            </Link>
          </div>
        </div>
      </section>

      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link className={styles.logo} href="/">
              Inforisen
            </Link>
            <p>
              Wholesale social media services for resellers, agencies and
              creators. Automated, tracked and priced per 1,000.
            </p>
          </div>

          <nav aria-label="Footer" className={styles.columns}>
            {columns.map((column) => (
              <div key={column.title}>
                <p className={styles.columnTitle}>{column.title}</p>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} prefetch={false}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className={styles.bottom}>
          <p>© {year} Inforisen. All rights reserved.</p>
          <p>All prices in USD, per 1,000 units unless stated.</p>
        </div>
      </div>

      <div aria-hidden="true" className={styles.wordmark}>
        <Image alt="" className={styles.wordmarkImage} sizes="100vw" src={wordmark} />
      </div>
    </footer>
  );
}
