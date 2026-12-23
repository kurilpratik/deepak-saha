"use client";

import { useEffect, useRef } from "react";
import styles from "@/app/articles/[slug]/article.module.css";

const NEW_MOON = 0.14;

/** Article text beside a moon that fills as the reader moves down the page. */
export function ReadingMoon({ children }: { children: React.ReactNode }) {
  const moon = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      if (!moon.current || !text.current) return;
      const { top, height } = text.current.getBoundingClientRect();
      const screen = window.innerHeight;
      // Starts when the text reaches the middle of the screen, full when its end comes into view.
      const read = (screen * 0.5 - top) / Math.max(height - screen * 0.4, 1);
      moon.current.style.setProperty("--read", String(Math.max(NEW_MOON, Math.min(1, read))));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className={styles.read}>
      <div ref={moon} className={styles.moon} aria-hidden="true" />
      <div ref={text} className={styles.text}>
        {children}
      </div>
    </div>
  );
}
