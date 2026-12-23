import { amazonAuthorPage } from "@/content/books";
import { facebookPage, siteUrl } from "@/content/site";
import type { Book } from "@/content/types";

/** "April 2026" as "2026-04". */
const yearMonth = (published: string) => {
  const date = new Date(`1 ${published} UTC`);
  return date.toISOString().slice(0, 7);
};

/** Tells search engines who the author is and which books are his. */
export function StructuredData({ books }: { books: Book[] }) {
  const author = {
    "@type": "Person",
    "@id": "#author",
    name: "Deepak Kumar Saha",
    jobTitle: "Author and poet",
    ...(siteUrl && { url: `${siteUrl}/`, image: `${siteUrl}/images/deepak-portrait.jpg` }),
    sameAs: [amazonAuthorPage, facebookPage],
  };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      author,
      ...books.map((b) => ({
        "@type": "Book",
        name: b.title,
        ...(b.nativeTitle && { alternateName: b.nativeTitle.text }),
        author: { "@id": "#author" },
        description: b.blurb,
        ...(b.genre && { genre: b.genre }),
        inLanguage: b.nativeTitle?.lang ?? "en",
        numberOfPages: b.pages,
        datePublished: yearMonth(b.published),
        publisher: { "@type": "Organization", name: "BlueRose" },
        ...(siteUrl && { image: `${siteUrl}${b.cover.src}` }),
        sameAs: [b.amazonUrl, b.blueRoseUrl],
      })),
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
