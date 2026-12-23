"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useViewer } from "@/components/use-viewer";
import type { Picture } from "@/content/types";
import styles from "./gallery.module.css";

// A row is full once its pictures, side by side, are this many times wider than tall.
const rowRatio = 4.2;

const ratio = (p: Picture) => p.width / p.height;
const total = (row: Picture[]) => row.reduce((sum, p) => sum + ratio(p), 0);

/** Column span on phones: see gallery.module.css. */
function shape(p: Picture) {
  if (ratio(p) >= 2) return styles.full;
  if (ratio(p) > 1) return styles.wide;
  return ratio(p) === 1 ? `${styles.wide} ${styles.square}` : "";
}

function toRows(pictures: Picture[]) {
  const rows: Picture[][] = [];
  for (const p of pictures) {
    const last = rows.at(-1);
    if (last && total(last) < rowRatio) last.push(p);
    else rows.push([p]);
  }
  return rows;
}

export function Gallery({ pictures }: { pictures: Picture[] }) {
  const { open, viewer } = useViewer(pictures, "Photo, large view");

  return (
    <>
      <div className={styles.rows}>
        {toRows(pictures).map((row) => (
          <div
            key={row[0].id}
            className={styles.row}
            // Keeps a short last row from blowing its pictures up.
            style={{ maxWidth: `${Math.min(100, (total(row) / rowRatio) * 100)}%` }}
          >
            {row.map((p) => (
              <button
                key={p.id}
                type="button"
                data-motion="settle"
                className={`${styles.photo} ${shape(p)}`}
                style={{ "--ratio": ratio(p) } as CSSProperties}
                onClick={(e) => open(e, pictures.indexOf(p))}
              >
                <Image
                  src={p.src}
                  width={p.width}
                  height={p.height}
                  sizes={`(max-width: 1100px) ${ratio(p) >= 2 ? 92 : ratio(p) >= 1 ? 62 : 31}vw, ${Math.round((ratio(p) / total(row)) * 1080)}px`}
                  alt={p.alt}
                />
              </button>
            ))}
          </div>
        ))}
      </div>
      {viewer}
    </>
  );
}
