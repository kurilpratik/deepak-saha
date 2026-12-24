import type { Metadata, Viewport } from "next";
import { Lato, Mukta } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { amazonAuthorPage } from "@/content/books";
import { email, facebookPage, siteUrl } from "@/content/site";
import { getBooks } from "@/lib/content";
import { countWord } from "@/lib/format";
import "./globals.css";
import "./motion.css";

// Calibri Light comes from the visitor's own computer. Lato is the stand-in elsewhere.
const lato = Lato({ weight: ["300", "400"], subsets: ["latin"], variable: "--font-lato" });
const mukta = Mukta({ weight: "300", subsets: ["devanagari"], variable: "--font-mukta", preload: false });

export const metadata: Metadata = {
  title: { default: "Deepak Kumar Saha, author and poet", template: "%s | Deepak Kumar Saha" },
  description:
    "Books, articles and paintings by Deepak Kumar Saha, author of Nothing, Reminder, My Shiva, Badal Aur Chhaya and It’s All in the Mind.",
  openGraph: {
    type: "website",
    siteName: "Deepak Kumar Saha",
    locale: "en_IN",
    ...(siteUrl && {
      url: "./",
      images: [{ url: "/images/share.jpg", width: 1200, height: 630, alt: "Deepak Kumar Saha, author and poet, with his five books" }],
    }),
  },
  twitter: { card: siteUrl ? "summary_large_image" : "summary" },
  ...(siteUrl && { metadataBase: new URL(siteUrl), alternates: { canonical: "./" } }),
};

export const viewport: Viewport = { themeColor: "#dddfe1" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const books = await getBooks();
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${lato.variable} ${mukta.variable}`}>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <footer className="site-footer">
          <p>© 2026 Deepak Kumar Saha</p>
          <nav aria-label="Contact and links">
            <a href={amazonAuthorPage} target="_blank" rel="noopener noreferrer">
              All {countWord(books.length)} books on Amazon
            </a>
            <a href={facebookPage} target="_blank" rel="noopener noreferrer">
              Club Shiva on Facebook
            </a>
            <a href={`mailto:${email}`}>{email}</a>
          </nav>
        </footer>
      </body>
    </html>
  );
}
