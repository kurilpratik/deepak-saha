import Image from "next/image";
import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import { Lato } from "next/font/google";
import { ArticleLink } from "@/components/article-link";
import { BuyLink } from "@/components/buy-link";
import { Gallery } from "@/components/gallery";
import { StructuredData } from "@/components/structured-data";
import { galleryIntro } from "@/content/gallery";
import { getArticles, getBooks, getHomeArtworks, getHomeGalleryPictures } from "@/lib/content";
import { articleFacts, bookFacts } from "@/lib/format";
import styles from "./home.module.css";

const heavy = Lato({ weight: "900", subsets: ["latin"] });

const cssVar = (name: string, value: string) => ({ [name]: value }) as CSSProperties;

// The dot grows from the newest book back to the first.
const dotSizes = [14, 52, 112, 190, 290];
// How far the shadow has moved off each cover, from the first book to the newest.
const phases = ["101%", "70%", "44%", "20%", "0%"];

export default async function Home() {
  const [books, articles, art, photos] = await Promise.all([
    getBooks(),
    getArticles(),
    getHomeArtworks(),
    getHomeGalleryPictures(),
  ]);
  const oldestFirst = books.slice(0, phases.length).reverse();

  return (
    <>
      <StructuredData books={books} />
      <section className={styles.hero}>
        <h1 data-motion="enter">
          A journey starts with “It’s All in the Mind”
          <br />
          And in the end, it’s “Nothing”...
        </h1>
        <div className={styles.shelf}>
          <svg className={`${styles.watermark} ${heavy.className}`} viewBox="0 0 1300 270" aria-hidden="true" data-motion="appear">
            <text x="-4" y="268" textLength="1325" lengthAdjust="spacingAndGlyphs">
              AUTHOR
            </text>
          </svg>
          <ul className={styles.phases} aria-label="His books in the order he published them">
            {oldestFirst.map((b, i) => (
              <li key={b.slug}>
                <Link href={`/#${b.slug}`} style={{ ...cssVar("--shadow", phases[i]), ...cssVar("--delay", `${0.2 + i * 0.12}s`) }}>
                  <span className={b.phaseCrop ? styles.moon : `${styles.moon} ${styles.newMoon}`} data-motion="phase">
                    {b.phaseCrop && (
                      <Image
                        src={b.cover.src}
                        width={b.cover.width}
                        height={b.cover.height}
                        sizes="480px"
                        loading="eager"
                      decoding="sync"
                        alt=""
                        style={{
                          width: `${b.phaseCrop.width}%`,
                          left: `${b.phaseCrop.left}%`,
                          top: `${b.phaseCrop.top}%`,
                        }}
                      />
                    )}
                  </span>
                  <b>{b.title}</b>
                  <small>{b.published}</small>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className={styles.flow}>
        <span className={styles.thread} aria-hidden="true" data-motion="draw" />

        <div id="books">
          {books.map((b, i) => {
            const cover = (
              <Image
                src={b.cover.src}
                width={b.cover.width}
                height={b.cover.height}
                sizes="(max-width: 1100px) 330px, 420px"
                alt={b.cover.alt}
                data-motion="rise"
              />
            );
            const text = (
              <div className={styles.text} data-motion="rise">
                <h2 lang={b.nativeTitle?.lang}>{b.nativeTitle?.text ?? b.title}</h2>
                <p>{b.blurb}</p>
                <p className={styles.facts}>{bookFacts(b)}</p>
                <div className={styles.buys}>
                  <BuyLink href={b.amazonUrl} tone="dark">
                    Buy on Amazon
                  </BuyLink>
                  <BuyLink href={b.blueRoseUrl}>BlueRose store</BuyLink>
                </div>
              </div>
            );
            const dot = <i aria-hidden="true" data-motion="grow" />;
            const parts = i % 2 === 0 ? [cover, dot, text] : [text, dot, cover];
            return (
              <section
                key={b.slug}
                id={b.slug}
                className={i === 0 ? `${styles.book} ${styles.newest}` : styles.book}
                style={cssVar("--dot", `${dotSizes[Math.min(i, dotSizes.length - 1)]}px`)}
              >
                {parts.map((part, n) => (
                  <Fragment key={n}>{part}</Fragment>
                ))}
              </section>
            );
          })}
        </div>

        <section className={styles.articles} id="articles" data-motion="swell">
          <h2>Articles</h2>
          <ul>
            {articles
              .filter((a) => a.onHome)
              .map((a) => (
                <li key={a.title}>
                  <h3>
                    <ArticleLink article={a} />
                  </h3>
                  <p>{articleFacts(a)}</p>
                </li>
              ))}
          </ul>
          <Link className="button on-dark" href="/articles">
            Read all articles
          </Link>
        </section>

        <section className={styles.art} id="art" data-motion="swell">
          <h2>Art</h2>
          {art.map((a) => (
            <figure key={a.id} data-motion="rise">
              <Image src={a.src} width={a.width} height={a.height} sizes="(max-width: 1100px) 90vw, 600px" alt={a.alt} />
              <figcaption>{a.title}</figcaption>
            </figure>
          ))}
          <Link className="button" href="/art">
            View all art
          </Link>
        </section>

        <section className={styles.gallery} id="gallery">
          <h2>Gallery</h2>
          <p>{galleryIntro}</p>
          <Gallery pictures={photos} />
          <Link className="button" href="/gallery">
            View all pictures
          </Link>
        </section>

        <section className={styles.about} id="about">
          <div className={styles.face} data-motion="eclipse">
            <Image src="/images/deepak-portrait.jpg" width={625} height={1049} sizes="390px" alt="Portrait of Deepak Kumar Saha" />
          </div>
          <h2>The man behind the dot</h2>
          <p>
            Deepak Kumar Saha worked in brand marketing at ITC and in West Africa, then founded his agency, Envisage
            Communique, in Lucknow in 2002.
          </p>
          <p>
            His first book came out in November 2025. He calls himself a thinker, an observer and a spiritual seeker.
          </p>
        </section>
      </div>
    </>
  );
}
