import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { renderPages } from "../.prerender/entry-server.js";

const distDir = new URL("../dist/", import.meta.url);
const template = await readFile(new URL("index.html", distDir), "utf8");
const mountPoint = '<div id="root"></div>';

if (!template.includes(mountPoint)) {
  throw new Error("O ponto de montagem não foi encontrado no HTML do build.");
}

const escapeHtml = (value) =>
  value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const manifest = JSON.parse(await readFile(new URL(".vite/manifest.json", distDir), "utf8"));

/** Script de cliente só nas páginas que declaram clientEntry (a home segue sem JavaScript). */
function clientScript(entry) {
  if (!entry) return "";
  const chunk = manifest[entry];
  if (!chunk?.file) throw new Error(`Entrada ${entry} não encontrada no manifesto do Vite.`);
  return `<script type="module" src="/${chunk.file}"></script>`;
}

for (const page of renderPages()) {
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeHtml(page.title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, (_, start, end) => start + escapeHtml(page.description) + end)
    .replace(mountPoint, () => '<div id="root">' + page.html + "</div>" + clientScript(page.clientEntry));

  const output = new URL(page.outputFile, distDir);
  await mkdir(new URL(".", output), { recursive: true });
  await writeFile(output, html);
}

// O manifesto só serve ao build: não publicar.
await rm(new URL(".vite", distDir), { recursive: true, force: true });
