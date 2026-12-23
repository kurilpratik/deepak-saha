"use client";

import { useState, type CSSProperties } from "react";
import styles from "@/app/articles/articles.module.css";
import type { Article, Topic } from "@/content/types";
import { topicLabels } from "@/lib/format";
import { ArticleLink } from "./article-link";

const PX_PER_MINUTE = 9;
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
            const size = a.kind === "written" ? Math.min(a.minutes * PX_PER_MINUTE, 110) : EXTERNAL_DOT;
            return (
              <li key={a.title} style={{ "--dot": `${size}px` } as CSSProperties}>
                <i className={a.kind === "external" ? styles.ring : undefined} aria-hidden="true" data-motion="grow" />
                <h2>
                  <ArticleLink article={a} />
                </h2>
                <p>
                  {a.summary}
                  {a.demo && " Demo article."}
                </p>
                <p className={styles.length}>{a.kind === "written" ? `${a.minutes} min` : "Interview"}</p>
              </li>
            );
          })}
      </ul>
    </>
  );
}
