import { articles } from "@/content/articles";
import { artworks, homeArtworkIds } from "@/content/art";
import { books } from "@/content/books";
import { galleryPictures, homeGalleryIds } from "@/content/gallery";
import type { Article, Artwork, Book, Picture, WrittenArticle } from "@/content/types";

// Pages read content only through these functions. To add a CMS, change what
// happens inside them; they are async already so the pages can stay as they are.

export async function getBooks(): Promise<Book[]> {
  return books;
}

export async function getArticles(): Promise<Article[]> {
  return articles;
}

export async function getWrittenArticles(): Promise<WrittenArticle[]> {
  return (await getArticles()).filter((a) => a.kind === "written");
}

export async function getArticle(slug: string): Promise<WrittenArticle | undefined> {
  return (await getWrittenArticles()).find((a) => a.slug === slug);
}

export async function getArtworks(): Promise<Artwork[]> {
  return artworks;
}

export async function getGalleryPictures(): Promise<Picture[]> {
  return galleryPictures;
}

export async function getHomeGalleryPictures(): Promise<Picture[]> {
  const all = await getGalleryPictures();
  return homeGalleryIds.flatMap((id) => all.find((p) => p.id === id) ?? []);
}

export async function getHomeArtworks(): Promise<Artwork[]> {
  const all = await getArtworks();
  return homeArtworkIds.flatMap((id) => all.find((a) => a.id === id) ?? []);
}
