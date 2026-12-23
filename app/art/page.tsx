import type { Metadata } from "next";
import { ArtWall } from "@/components/art-wall";
import { BooksArch } from "@/components/books-arch";
import { getArtworks } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const artworks = await getArtworks();
  return {
    title: "Art",
    description: "Paintings by Deepak Kumar Saha, the author of Nothing, Reminder and My Shiva.",
    // Keeps stand-in pictures out of search results.
    robots: artworks.some((a) => a.demo) ? { index: false } : undefined,
  };
}

export default async function ArtPage() {
  return (
    <>
      <ArtWall artworks={await getArtworks()} />
      <BooksArch />
    </>
  );
}
