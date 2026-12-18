import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const root = process.cwd();
const types = { ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".svg":"image/svg+xml" };
createServer(async (req,res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    const relative = pathname === "/" ? "index.html" : normalize(pathname).replace(/^([/\\])+/, "");
    const path = join(root, relative);
    if (!path.startsWith(root)) throw new Error("Invalid path");
    const body = await readFile(path);
    res.writeHead(200, { "content-type": types[extname(path)] || "application/octet-stream", "cache-control":"no-store" });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type":"text/plain; charset=utf-8" });
    res.end("Not found");
  }
}).listen(Number(process.env.PORT || 4173), "0.0.0.0", () => {
  process.stdout.write("0xDAO preview server on http://localhost:" + (process.env.PORT || 4173) + "\\n");
});
