// Builds the site into html/, ready to upload to the web host. Run: npm run html
import { execSync } from "node:child_process";
import { existsSync, readdirSync, renameSync, rmSync } from "node:fs";
import { join, relative, sep } from "node:path";

execSync("npx next build", { stdio: "inherit" });

for (const file of ["index.html", "404.html", ".htaccess"]) {
  if (!existsSync(`out/${file}`)) throw new Error(`The build did not produce ${file}`);
}

// Next writes its preload files as __next.art/__PAGE__.txt, but the browser asks
// for __next.art.__PAGE__.txt. Plain web hosts need the names to match.
const entries = readdirSync("out", { recursive: true, withFileTypes: true });
for (const entry of entries.filter((e) => e.isFile())) {
  const parts = relative("out", join(entry.parentPath, entry.name)).split(sep);
  const start = parts.findIndex((part) => part.startsWith("__next."));
  if (start === -1 || start === parts.length - 1) continue;
  renameSync(join("out", ...parts), join("out", ...parts.slice(0, start), parts.slice(start).join(".")));
}
for (const entry of entries.filter((e) => e.isDirectory() && e.name.startsWith("__next."))) {
  rmSync(join(entry.parentPath, entry.name), { recursive: true, force: true });
}

rmSync("html", { recursive: true, force: true });
renameSync("out", "html");
console.log("\nDone. Upload everything inside html/ to public_html.");
