import Image from "next/image";
import Link from "next/link";
import type { Book, WrittenArticle } from "@/content/types";
import { getBooks } from "@/lib/content";
import { bookFacts, countWord } from "@/lib/format";
import { BuyLink } from "./buy-link";

function Covers({ books, sizes }: { books: Book[]; sizes: string }) {
  return (
    <ul className="covers">
      {books.map((b) => (
        <li key={b.slug} data-motion="rise">
          <Link href={`/#${b.slug}`}>
            <Image src={b.cover.src} width={b.cover.width} height={b.cover.height} sizes={sizes} alt={b.title} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Closes a page with all the books, or with one picked by the editor and the rest below it. */
export async function BooksArch({ readNext }: { readNext?: WrittenArticle["readNext"] }) {
  const books = await getBooks();
  const picked = readNext && books.find((b) => b.slug === readNext.book);

  if (!picked) {
    return (
      <section className="arch">
        <h2>His {countWord(books.length)} books</h2>
        <Covers books={books} sizes="165px" />
      </section>
    );
  }

  return (
    <section className="arch">
      <h2>Read this next</h2>
      <div className="next-book">
        <Image src={picked.cover.src} width={picked.cover.width} height={picked.cover.height} sizes="320px" alt={picked.cover.alt} data-motion="rise" />
        <div>
          <h3 lang={picked.nativeTitle?.lang}>{picked.nativeTitle?.text ?? picked.title}</h3>
          <p>{readNext.note ?? picked.blurb}</p>
          <p className="facts">{bookFacts(picked)}</p>
          <BuyLink href={picked.amazonUrl} tone="light">
            Buy on Amazon
          </BuyLink>
        </div>
      </div>
      <div className="other-books">
        <h2>His other books</h2>
        <Covers books={books.filter((b) => b !== picked)} sizes="110px" />
      </div>
    </section>
  );
}
