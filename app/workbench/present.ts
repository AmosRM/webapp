import { existsSync } from "node:fs";
import path from "node:path";
import { items, type WorkbenchItem } from "./items";

/* A local href is either a file (/x/y.html) or a directory served by its
   index (/CINET). Check both, or a short URL silently drops its card.   */
function filesFor(item: WorkbenchItem) {
  const stripped = item.href.replace(/^\//, "");
  if (stripped.endsWith(".html")) {
    return [stripped];
  }
  return [`${stripped}.html`, path.join(stripped, "index.html")];
}

/* Workbench items whose page exists, so no card leads to a 404. */
export function presentItems() {
  const publicDir = path.join(process.cwd(), "public");
  return items.filter((it) => {
    if (it.href.startsWith("http") || it.href.startsWith("#")) {
      return true;
    }
    return filesFor(it).some((f) => existsSync(path.join(publicDir, f)));
  });
}
