// Vérifie dans dist/ qu'aucun texte visible ne garde une espace ordinaire avant : ; ! ? » ou après « .
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const TOKENS = /(<!--[\s\S]*?-->|<(script|style|textarea|pre|code)\b[^>]*>[\s\S]*?<\/\2>|<[^>]+>)|([^<]+)/gi;
const BAD = / [:;!?»]|« /;
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });

let pages = 0;
const bad = [];
for (const f of walk('dist').filter((f) => f.endsWith('.html'))) {
  pages++;
  const html = readFileSync(f, 'utf8');
  for (const m of html.matchAll(TOKENS)) {
    const text = m[3];
    if (text !== undefined && BAD.test(text)) bad.push(`${f} : …${text.match(/.{0,25}(?: [:;!?»]|« ).{0,15}/)?.[0]}…`);
  }
}
console.log(`${pages} pages contrôlées, ${bad.length} espace(s) ordinaire(s) restante(s) avant la ponctuation.`);
bad.slice(0, 15).forEach((b) => console.log('  ', b));
process.exit(bad.length ? 1 : 0);
