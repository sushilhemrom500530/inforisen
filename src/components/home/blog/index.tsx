import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import post1 from "../../../assets/post-1.png";
import post2 from "../../../assets/post-2.png";
import post3 from "../../../assets/post-3.jpg";
import { revealDelay } from "../../motion/reveal";
import { ArrowRightIcon, ArrowUpRightIcon } from "../shared/icons";
import ui from "../shared/ui.module.css";
import styles from "./blog.module.css";

type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: StaticImageData;
};

const posts: Post[] = [
  {
    slug: "drip-feed-orders-explained",
    title: "Drip-Feed Orders Explained: Steady Growth Without Sudden Spikes",
    excerpt:
      "Why splitting one big order into daily runs looks more natural, and how to set the run count and interval for each platform.",
    category: "Guides",
    date: "2026-12-10",
    readTime: "6 min read",
    image: post3,
  },
  {
    slug: "choosing-instagram-services",
    title: "Picking the Right Instagram Service for a New Account",
    excerpt:
      "Real-looking vs. budget followers, refill periods and start speed — what actually matters.",
    category: "Instagram",
    date: "2026-11-28",
    readTime: "4 min read",
    image: post1,
  },
  {
    slug: "start-reselling-with-api",
    title: "Start Reselling in an Afternoon with the Inforisen API",
    excerpt:
      "Connect your panel, import services and set your margins step by step.",
    category: "Resellers",
    date: "2026-11-14",
    readTime: "8 min read",
    image: post2,
  },
];

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
    year: "numeric",
  });

function PostMeta({ post }: { post: Post }) {
  return (
    <p className={styles.meta}>
      <span className={styles.category}>{post.category}</span>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden="true">·</span>
      <span>{post.readTime}</span>
    </p>
  );
}

export default function BlogSection() {
  const [featured, ...rest] = posts;

  return (
    <section aria-labelledby="blog-heading" className={styles.section}>
      <div className={ui.container}>
        <header className={styles.header}>
          <div data-reveal>
            <span className={ui.eyebrow}>From the Blog</span>
            <h2 className={ui.heading} id="blog-heading">
              Practical Notes on <span>Social Growth</span>
            </h2>
          </div>
          <Link className={ui.secondary} data-reveal="fade" href="/blog">
            All Articles
            <ArrowRightIcon />
          </Link>
        </header>

        <div className={styles.grid}>
          <article className={`${styles.post} ${styles.featured}`} data-reveal>
            <div className={styles.media}>
              <Image
                alt=""
                className={styles.image}
                placeholder="blur"
                sizes="(max-width: 900px) 92vw, 42vw"
                src={featured.image}
              />
            </div>
            <div className={styles.body}>
              <PostMeta post={featured} />
              <h3 className={styles.title}>
                <Link className={styles.stretched} href={`/blog/${featured.slug}`}>
                  {featured.title}
                </Link>
              </h3>
              <p className={styles.excerpt}>{featured.excerpt}</p>
              <span aria-hidden="true" className={styles.readMore}>
                Read article <ArrowUpRightIcon />
              </span>
            </div>
          </article>

          <div className={styles.side}>
            {rest.map((post, index) => (
              <article
                className={`${styles.post} ${styles.compact}`}
                data-reveal
                key={post.slug}
                style={revealDelay(index + 1, 120)}
              >
                <div className={styles.media}>
                  <Image
                    alt=""
                    className={styles.image}
                    placeholder="blur"
                    sizes="(max-width: 560px) 92vw, (max-width: 900px) 40vw, 16vw"
                    src={post.image}
                  />
                </div>
                <div className={styles.body}>
                  <PostMeta post={post} />
                  <h3 className={styles.title}>
                    <Link className={styles.stretched} href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h3>
                  <p className={styles.excerpt}>{post.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
