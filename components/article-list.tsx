"use client";

import { useState, type CSSProperties } from "react";
import styles from "@/app/articles/articles.module.css";
import type { Article, Topic } from "@/content/types";
import { readingMinutes, topicLabels, wordCount } from "@/lib/format";
import { ArticleLink } from "./article-link";

// The dot's area follows the word count, so short pieces still differ in size.
const DOT_SCALE = 2.2;
const MAX_DOT = 110;
const EXTERNAL_DOT = 27;

export function ArticleList({ articles }: { articles: Article[] }) {
  const [topic, setTopic] = useState<Topic | null>(null);
  const topics = (Object.keys(topicLabels) as Topic[]).filter((t) => articles.some((a) => a.topic === t));

  return (
    <>
      <div className={styles.filters} role="group" aria-label="Filter articles by subject">
        {[null, ...topics].map((t) => (
          <button key={t ?? "all"} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)}>
            {t ? topicLabels[t] : "All"}
          </button>
        ))}
      </div>
      <ul className={styles.list}>
        {articles
          .filter((a) => !topic || a.topic === topic)
          .map((a) => {
            const size = a.kind === "written" ? Math.min(Math.round(DOT_SCALE * Math.sqrt(wordCount(a))), MAX_DOT) : EXTERNAL_DOT;
            return (
              <li key={a.title} style={{ "--dot": `${size}px` } as CSSProperties}>
                <i className={a.kind === "external" ? styles.ring : undefined} aria-hidden="true" data-motion="grow" />
                <h2>
                  <ArticleLink article={a} />
                </h2>
                <p>
                  {a.summary}
                  {a.kind === "written" && " By Deepak Saha."}
                </p>
                <p className={styles.length}>{a.kind === "written" ? `${readingMinutes(a)} min` : "Interview"}</p>
              </li>
            );
          })}
      </ul>
    </>
  );
}
