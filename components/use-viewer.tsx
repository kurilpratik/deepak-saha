"use client";

import Image from "next/image";
import { useRef, useState, type MouseEvent } from "react";
import type { Picture } from "@/content/types";
import styles from "./viewer.module.css";

/** The dark full-screen view shared by the Art page and the gallery. */
export function useViewer(pictures: Picture[], label: string) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const shown = pictures[index];

  const step = (by: number) => setIndex((i) => (i + by + pictures.length) % pictures.length);

  const open = (event: MouseEvent<HTMLButtonElement>, i: number) => {
    // The dark circle grows out of the picture that was picked.
    const box = event.currentTarget.getBoundingClientRect();
    dialog.current?.style.setProperty("--x", `${box.left + box.width / 2}px`);
    dialog.current?.style.setProperty("--y", `${box.top + box.height / 2}px`);
    setIndex(i);
    dialog.current?.showModal();
  };

  const viewer = (
    <dialog
      ref={dialog}
      className={styles.viewer}
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      {shown && (
        <>
          <button type="button" className={styles.close} onClick={() => dialog.current?.close()}>
            Close
          </button>
          <Image key={shown.id} src={shown.src} width={shown.width} height={shown.height} sizes="100vw" alt={shown.alt} />
          <div className={styles.bar}>
            <button type="button" onClick={() => step(-1)}>
              Previous
            </button>
            <p aria-live="polite">
              {shown.title}
              {shown.details && <small>{shown.details}</small>}
            </p>
            <button type="button" onClick={() => step(1)}>
              Next
            </button>
          </div>
        </>
      )}
    </dialog>
  );

  return { open, viewer };
}
