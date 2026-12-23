"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const links = [
  { href: "/#books", label: "Books" },
  { href: "/articles", label: "Articles" },
  { href: "/art", label: "Art" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#about", label: "About" },
];

export function SiteHeader() {
  const path = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const current = (href: string) => (path === href ? "page" : path.startsWith(`${href}/`) ? true : undefined);

  // The panel is for phones only: close it if the screen becomes wider (see globals.css).
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 701px)");
    const close = () => menu.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  const items = (onClick?: () => void) =>
    links.map(({ href, label }) => (
      <Link key={href} href={href} aria-current={current(href)} onClick={onClick}>
        {label}
      </Link>
    ));

  return (
    <header className="site-header">
      <Link className="byline" href={path === "/" ? "/#about" : "/"}>
        <span className="byline-face">
          <Image src="/images/deepak-portrait.jpg" width={625} height={1049} sizes="92px" loading="eager" alt="" />
        </span>
        <span>
          Deepak Kumar Saha
          <small>Author and poet</small>
        </span>
      </Link>
      <nav className="site-nav" aria-label="Main">
        {items()}
      </nav>

      <button
        type="button"
        className="menu-button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => menu.current?.showModal()}
      >
        <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
          <path d="M2 8h24M2 14h24M2 20h24" />
        </svg>
      </button>
      <dialog ref={menu} className="menu" aria-label="Menu">
        <button type="button" className="menu-button" aria-label="Close menu" onClick={() => menu.current?.close()}>
          <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
            <path d="M5 5l18 18M23 5L5 23" />
          </svg>
        </button>
        <nav aria-label="Main">{items(() => menu.current?.close())}</nav>
      </dialog>
    </header>
  );
}
