import type { Article, Book, Topic, WrittenArticle } from "@/content/types";

export const topicLabels: Record<Topic, string> = {
  mind: "Mind",
  faith: "Faith",
  poetry: "Poetry",
  interviews: "Interviews",
};

const words = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

export const countWord = (n: number) => words[n] ?? String(n);

export const bookFacts = (b: Book) => [b.genre, `${b.pages} pages`, b.published].filter(Boolean).join(", ");

export const articleHref = (a: Article) => (a.kind === "written" ? `/articles/${a.slug}` : a.url);

const WORDS_PER_MINUTE = 200;

export const wordCount = (a: WrittenArticle) =>
  a.body
    .flatMap((block) => (block.type === "ul" ? block.items : block.text))
    .reduce((n, text) => n + text.trim().split(/\s+/).length, 0);

export const readingMinutes = (a: WrittenArticle) => Math.max(1, Math.round(wordCount(a) / WORDS_PER_MINUTE));

export const articleFacts = (a: Article) =>
  a.kind === "written" ? `Deepak Saha, ${readingMinutes(a)} min` : a.source;
