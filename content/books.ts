import type { Book } from "./types";

export const amazonAuthorPage = "https://www.amazon.in/stores/author/B0HR5CSFKG/allbooks";

// Newest first. Amazon links use the ISBN-10.
export const books: Book[] = [
  {
    slug: "nothing",
    title: "Nothing",
    blurb: "His newest book, a collection of poems.",
    genre: "Poetry",
    pages: 164,
    published: "December 2026",
    cover: { src: "/images/books/nothing.jpg", width: 635, height: 800, alt: "Cover of Nothing: one white dot on black" },
    amazonUrl: "https://www.amazon.in/dp/8162971297",
    blueRoseUrl: "https://blueroseone.com/store/product/nothing-3",
  },
  {
    slug: "reminder",
    title: "Reminder",
    blurb:
      "A guide to healing slowly. It runs by decade, from your 20s to your 50s, and each one ends with two blank pages for you.",
    genre: "Non-fiction",
    pages: 145,
    published: "April 2026",
    cover: { src: "/images/books/reminder.jpg", width: 635, height: 800, alt: "Cover of Reminder: a hand growing into a tree, white roots below" },
    phaseCrop: { width: 175.4, left: -39.5, top: -45.6 },
    amazonUrl: "https://www.amazon.in/dp/9378252052",
    blueRoseUrl: "https://blueroseone.com/store/product/reminder",
  },
  {
    slug: "badal-aur-chhaya",
    title: "Badal Aur Chhaya",
    nativeTitle: { text: "बादल और छाया", lang: "hi" },
    blurb:
      "Badal Aur Chhaya, Clouds and Shadow. Hindi poems that began as passing thoughts. Open it at random.",
    genre: "Poetry in Hindi",
    pages: 57,
    published: "December 2025",
    cover: { src: "/images/books/badal-aur-chhaya.jpg", width: 545, height: 800, alt: "Cover of Badal Aur Chhaya: storm clouds over tall grass" },
    phaseCrop: { width: 144.7, left: -4.4, top: -109.6 },
    amazonUrl: "https://www.amazon.in/dp/9375428664",
    blueRoseUrl: "https://blueroseone.com/store/product/badal-aur-chhaya",
  },
  {
    slug: "my-shiva",
    title: "My Shiva",
    blurb:
      "He was thirteen, frightened, and he surrendered. The story of the five decades with Shiva that followed.",
    pages: 84,
    published: "December 2025",
    cover: { src: "/images/books/my-shiva.jpg", width: 545, height: 800, alt: "Cover of My Shiva: a painting of a blue Shiva in meditation" },
    phaseCrop: { width: 175.4, left: -33.3, top: -6.1 },
    amazonUrl: "https://www.amazon.in/dp/9375423743",
    blueRoseUrl: "https://blueroseone.com/store/product/my-shiva",
  },
  {
    slug: "its-all-in-the-mind",
    title: "It’s All in the Mind",
    blurb:
      "His first book. Short reflections on how the mind shapes what we experience, one thought to a section.",
    genre: "Non-fiction",
    pages: 93,
    published: "November 2025",
    cover: { src: "/images/books/its-all-in-the-mind.jpg", width: 635, height: 800, alt: "Cover of It’s All in the Mind: a head in silhouette filled with colour" },
    phaseCrop: { width: 210.5, left: -103.5, top: -135.1 },
    amazonUrl: "https://www.amazon.in/dp/9375428109",
    blueRoseUrl: "https://blueroseone.com/store/product/its-all-in-the-mind",
  },
];
