"use client";

import Image from "next/image";
import styles from "@/app/art/art.module.css";
import { useViewer } from "@/components/use-viewer";
import type { Artwork } from "@/content/types";

export function ArtWall({ artworks }: { artworks: Artwork[] }) {
  const { open, viewer } = useViewer(artworks, "Painting, large view");

  return (
    <>
      <div className={styles.wall}>
        <div className={styles.intro} data-motion="enter">
          <h1>Art</h1>
          <p>Paintings by the author. Pick one to see it large, in the dark.</p>
        </div>
        {artworks.map((a, i) => (
          <button key={a.id} type="button" className={styles.work} data-motion="rise" onClick={(e) => open(e, i)}>
            <Image
              src={a.src}
              width={a.width}
              height={a.height}
              sizes="(max-width: 1100px) 90vw, 850px"
              loading={i === 0 ? "eager" : "lazy"}
              alt={a.alt}
            />
            <span>{a.title}</span>
          </button>
        ))}
      </div>
      {viewer}
    </>
  );
}
