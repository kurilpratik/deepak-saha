import type { Metadata } from "next";
import { BooksArch } from "@/components/books-arch";
import { Gallery } from "@/components/gallery";
import { galleryIntro } from "@/content/gallery";
import { getGalleryPictures } from "@/lib/content";
import styles from "./gallery-page.module.css";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Pictures from the launch of Reminder by Deepak Kumar Saha, New Delhi, 8 May 2026.",
};

export default async function GalleryPage() {
  return (
    <>
      <section className={styles.page}>
        <div className={styles.intro} data-motion="enter">
          <h1>Gallery</h1>
          <p>{galleryIntro}</p>
        </div>
        <Gallery pictures={await getGalleryPictures()} />
      </section>
      <BooksArch />
    </>
  );
}
