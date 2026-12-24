import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BooksArch } from "@/components/books-arch";
import { ReadingMoon } from "@/components/reading-moon";
import { getArticle, getWrittenArticles } from "@/lib/content";
import { articleFacts, topicLabels } from "@/lib/format";
import styles from "./article.module.css";

export async function generateStaticParams() {
  return (await getWrittenArticles()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/articles/[slug]">): Promise<Metadata> {
  const article = await getArticle((await params).slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function ArticlePage({ params }: PageProps<"/articles/[slug]">) {
  const article = await getArticle((await params).slug);
  if (!article) notFound();

  return (
    <>
      <article>
        <div className={styles.title} data-motion="enter">
          <h1>{article.title}</h1>
          <p>{article.summary}</p>
          <small>
            {topicLabels[article.topic]}. {articleFacts(article)}
          </small>
        </div>
        <ReadingMoon>
          {article.body.map((block, i) => {
            if (block.type === "h2") return <h2 key={i}>{block.text}</h2>;
            if (block.type === "ul") {
              return (
                <ul key={i}>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            return <p key={i}>{block.text}</p>;
          })}
          <Link className={`button ${styles.back}`} href="/articles">
            Read all articles
          </Link>
        </ReadingMoon>
      </article>
      <BooksArch readNext={article.readNext} />
    </>
  );
}
