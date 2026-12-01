// Typographie française : espaces insécables là où la langue les exige.
//   - espace insécable (U+00A0) avant « : » et « » », après « « »
//   - espace fine insécable (U+202F) avant « ; », « ! » et « ? »
// Appliqué au HTML final de chaque page (src/middleware.ts), uniquement sur le texte visible et quelques attributs
// de texte (title, alt, aria-label, placeholder, meta description). Les scripts, styles, <pre>, <code> et <textarea>
// ne sont jamais modifiés. Aucune dépendance : réutilisable par scripts/check-typo.mjs.

const NBSP = ' ';
const NNBSP = ' ';

/** Corrige un fragment de texte brut. */
export function fixText(t) {
  return t
    .replace(/[ \t]+([:»])/g, (_, p) => NBSP + p)
    .replace(/[ \t]+([;!?])/g, (_, p) => NNBSP + p)
    .replace(/(«)[ \t]+/g, '$1' + NBSP);
}

const ATTRS = /\b(title|alt|aria-label|placeholder)="([^"]*)"/gi;
const META_DESC = /^(<meta\s[^>]*name="description"[^>]*\scontent=")([^"]*)(")/i;

/** Corrige une balise : seuls certains attributs textuels sont touchés (jamais href, src, class…). */
function fixTag(tag) {
  let out = tag.replace(ATTRS, (_, name, value) => `${name}="${fixText(value)}"`);
  out = out.replace(META_DESC, (_, a, v, c) => a + fixText(v) + c);
  return out;
}

const TOKENS = /(<!--[\s\S]*?-->|<(script|style|textarea|pre|code)\b[^>]*>[\s\S]*?<\/\2>|<[^>]+>)|([^<]+)/gi;

/** Applique la typographie française à un document HTML complet. */
export function frenchTypo(html) {
  return html.replace(TOKENS, (match, tag, rawName, text) => {
    if (text !== undefined) return fixText(text);
    if (rawName || match.startsWith('<!--')) return match; // script, style, pre, code, textarea, commentaires : intacts
    return fixTag(match);
  });
}
