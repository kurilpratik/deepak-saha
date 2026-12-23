export type Book = {
  slug: string;
  title: string;
  /** Title in its own script, shown in place of `title` where there is room. */
  nativeTitle?: { text: string; lang: string };
  blurb: string;
  genre?: string;
  pages: number;
  published: string;
  cover: { src: string; width: number; height: number; alt: string };
  /** Crop of the cover inside the round phases on the home page, in % of the circle. */
  phaseCrop?: { width: number; left: number; top: number };
  amazonUrl: string;
  blueRoseUrl: string;
};

export type Topic = "mind" | "faith" | "poetry" | "interviews";

export type Block = { type: "p" | "h2"; text: string };

type ArticleBase = {
  title: string;
  summary: string;
  topic: Topic;
  onHome?: boolean;
  demo?: boolean;
};

export type WrittenArticle = ArticleBase & {
  kind: "written";
  slug: string;
  /** Reading time. Also sets the size of the dot on the Articles page. */
  minutes: number;
  /** The large circle at the top of the Articles page. One article at most. */
  featured?: boolean;
  body: Block[];
  /** Optional. Leave out to show the regular "His five books" footer. */
  readNext?: { book: string; note?: string };
};

export type ExternalArticle = ArticleBase & {
  kind: "external";
  url: string;
  source: string;
};

export type Article = WrittenArticle | ExternalArticle;

export type Picture = {
  id: string;
  title: string;
  details?: string;
  alt: string;
  src: string;
  width: number;
  height: number;
};

export type Artwork = Picture & { demo?: boolean };
