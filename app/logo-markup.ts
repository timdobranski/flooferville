import { readFileSync } from "node:fs";
import { join } from "node:path";

// Inlined so each letter group can be animated; ids become classes so the mark can render more than once.
export function getLogoMarkup() {
  const source = readFileSync(join(process.cwd(), "public/logo.svg"), "utf8");
  const letterCount = source.match(/id="letter-\d+-/g)?.length ?? 0;
  return source
    .replace(/<title[^>]*>[\s\S]*?<\/title>/, "")
    .replace(/\s(?:role|aria-labelledby)="[^"]*"/g, "")
    .replace(/id="nameplate"/, 'class="logo-plate"')
    .replace(/id="subtitle"/, 'class="logo-subtitle"')
    .replace(/id="flooferville"/, 'class="logo-word"')
    .replace(/id="subtitle-(\d+)-[a-z]+"/g, (_, n: string) => `class="logo-sub" style="--i:${Number(n) - 1}"`)
    .replace(/id="letter-(\d+)-[a-z]+"/g, (_, n: string) => `class="logo-letter${Number(n) === letterCount ? " is-last" : ""}" style="--i:${Number(n) - 1}"`);
}
