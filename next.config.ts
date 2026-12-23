import type { NextConfig } from "next";

// The site is hosted as plain HTML files (Hostinger), without a Node server.
const config: NextConfig = {
  output: "export",
  // Writes /articles/index.html, so /articles/ opens on any web host.
  trailingSlash: true,
  // Resizing pictures on request needs a server; the originals are served instead.
  images: { unoptimized: true },
};

export default config;
