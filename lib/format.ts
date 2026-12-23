import type { Article, Book, Topic } from "@/content/types";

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

export const articleFacts = (a: Article) =>
  a.kind === "written" ? `${a.demo ? "Demo article, " : ""}${a.minutes} min` : a.source;
