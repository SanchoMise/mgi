import theme from '../theme/theme.json';
import { buildPalette, auditPalette, paletteToCss } from '../theme/color.js';

const LS_THEME = 'mgi-theme-css';
const LS_PRIMARY = 'mgi-theme-primary';
const LS_FB = 'mgi-feedback';
const LS_NAME = 'mgi-feedback-name';

const store = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* stockage indisponible */ } },
  del: (k: string) => { try { localStorage.removeItem(k); } catch { /* idem */ } },
};

const defaultPrimary = () => {
  const fromVariant = document.querySelector<HTMLElement>('[data-proto]')?.dataset.defaultPrimary;
  return fromVariant || theme.seasons.find((s) => s.id === theme.default)!.primary;
};
const currentPrimary = () => store.get(LS_PRIMARY) ?? defaultPrimary();

function applyPrimary(hex: string, persist = true) {
  const palette = buildPalette(hex);
  const css = paletteToCss(palette);
  document.documentElement.style.cssText = css;
  if (persist) { store.set(LS_THEME, css); store.set(LS_PRIMARY, hex); }
  return palette;
}

type FbMap = Record<string, { text: string; name: string; date: string; title: string }>;
const readFb = (): FbMap => { try { return JSON.parse(store.get(LS_FB) || '{}'); } catch { return {}; } };

function toMarkdown(fb: FbMap) {
  const rows = Object.entries(fb);
  if (!rows.length) return '';
  return '# Retours sur le prototype MGI\n\n' + rows.map(([k, v]) => `## ${v.title}\n\`${k}\` · ${v.name || 'anonyme'} · ${v.date}\n\n${v.text}\n`).join('\n');
}

export function initProto() {
  document.documentElement.classList.remove('no-js');
  initPage();
  const root = document.querySelector<HTMLElement>('[data-proto]');
  if (!root || !root.querySelector('[data-pick]')) return; // page Guide : pas de barre de prototype
  const variant = root.dataset.variant!;
  const path = root.dataset.path!;
  const key = `${variant}:${path}`;

  /* ---- la barre reste visible ; l'en-tête du site se cale dessous ---- */
  const setH = () => document.documentElement.style.setProperty('--proto-h', root.offsetHeight + 'px');
  setH();
  new ResizeObserver(setH).observe(root);

  /* ---- panneaux ---- */
  const panels = [...root.querySelectorAll<HTMLElement>('.panel')];
  root.querySelectorAll<HTMLButtonElement>('[data-panel]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = root.querySelector<HTMLElement>(`#panel-${btn.dataset.panel}`)!;
      const open = target.hidden;
      panels.forEach((p) => (p.hidden = true));
      root.querySelectorAll('[data-panel]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
      if (open) { target.hidden = false; btn.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* ---- options à trancher (maquette C bis) : stockées dans le navigateur, appliquées en attributs sur <html> ---- */
  const LS_OPTS = 'mgi-opts';
  const readOpts = (): Record<string, string> => { try { return JSON.parse(store.get(LS_OPTS) || '{}'); } catch { return {}; } };
  const applyOpts = (o: Record<string, string>) => {
    for (const k of ['vous', 'actu', 'temo', 'annot']) { if (o[k]) document.documentElement.setAttribute('data-opt-' + k, o[k]); else document.documentElement.removeAttribute('data-opt-' + k); }
  };
  const optInputs = root.querySelectorAll<HTMLInputElement>('[data-opt]');
  if (optInputs.length) {
    const saved = readOpts(); applyOpts(saved);
    optInputs.forEach((i) => { i.checked = (saved[i.dataset.opt!] ?? (i.defaultChecked ? i.value : '')) === i.value; });
    optInputs.forEach((i) => i.addEventListener('change', () => { const o = readOpts(); o[i.dataset.opt!] = i.value; store.set(LS_OPTS, JSON.stringify(o)); applyOpts(o); zebra(); }));
    const annot = root.querySelector<HTMLInputElement>('[data-opt-annot]');
    if (annot) {
      annot.checked = saved.annot !== 'off';
      annot.addEventListener('change', () => { const o = readOpts(); o.annot = annot.checked ? 'on' : 'off'; store.set(LS_OPTS, JSON.stringify(o)); applyOpts(o); zebra(); });
    }
    root.querySelector('[data-opt-reset]')?.addEventListener('click', () => { store.del(LS_OPTS); applyOpts({}); optInputs.forEach((i) => { i.checked = i.defaultChecked; }); if (annot) annot.checked = true; zebra(); });
  }

  /* ---- couleurs ---- */
  const pick = root.querySelector<HTMLInputElement>('[data-pick]')!;
  const hexInput = root.querySelector<HTMLInputElement>('[data-hex]')!;
  const audit = root.querySelector<HTMLElement>('[data-audit]')!;
  const seasons = [...root.querySelectorAll<HTMLButtonElement>('[data-season]')];
  const render = (hex: string, persist = true) => {
    const palette = applyPrimary(hex, persist);
    pick.value = hex.length === 7 ? hex : pick.value;
    hexInput.value = hex;
    seasons.forEach((s) => s.setAttribute('aria-pressed', String(s.dataset.primary!.toLowerCase() === hex.toLowerCase())));
    audit.innerHTML = auditPalette(palette)
      .map((r) => `<tr><td>${r.name}</td><td>${r.ratio.toFixed(2)}:1</td><td class="${r.ok ? 'ok' : 'ko'}">${r.ok ? 'OK' : 'ÉCHEC'}</td></tr>`).join('');
  };
  render(currentPrimary(), false);
  seasons.forEach((b) => b.addEventListener('click', () => render(b.dataset.primary!)));
  pick.addEventListener('input', () => render(pick.value));
  hexInput.addEventListener('change', () => { const v = hexInput.value.startsWith('#') ? hexInput.value : '#' + hexInput.value; if (/^#[0-9a-fA-F]{6}$/.test(v)) render(v); });
  root.querySelector('[data-reset]')!.addEventListener('click', () => { store.del(LS_THEME); store.del(LS_PRIMARY); render(defaultPrimary(), false); });

  /* ---- retours ---- */
  const text = root.querySelector<HTMLTextAreaElement>('[data-fb-text]')!;
  const name = root.querySelector<HTMLInputElement>('[data-fb-name]')!;
  const list = root.querySelector<HTMLElement>('[data-fb-list]')!;
  const status = root.querySelector<HTMLElement>('[data-fb-status]')!;
  const count = root.querySelector<HTMLElement>('[data-fb-count]')!;
  name.value = store.get(LS_NAME) ?? '';
  const refresh = () => {
    const fb = readFb();
    text.value = fb[key]?.text ?? '';
    const n = Object.keys(fb).length;
    count.hidden = n === 0; count.textContent = String(n);
    list.innerHTML = Object.entries(fb).map(([k, v]) => `<li><small>${k.toUpperCase()}</small>${v.text.replace(/</g, '&lt;')}</li>`).join('') || '<li><small>Aucun retour pour l\'instant.</small></li>';
  };
  refresh();
  root.querySelector('[data-fb-save]')!.addEventListener('click', () => {
    const fb = readFb();
    const v = text.value.trim();
    if (v) fb[key] = { text: v, name: name.value.trim(), date: new Date().toLocaleDateString('fr-FR'), title: `${variant.toUpperCase()} · ${document.querySelector('h1')?.textContent?.trim() ?? path}` };
    else delete fb[key];
    store.set(LS_FB, JSON.stringify(fb)); store.set(LS_NAME, name.value.trim());
    status.textContent = v ? 'Retour enregistré.' : 'Retour supprimé.';
    refresh();
  });
  root.querySelector('[data-fb-copy]')!.addEventListener('click', async () => {
    const md = toMarkdown(readFb());
    try { await navigator.clipboard.writeText(md); status.textContent = md ? 'Copié dans le presse-papiers.' : 'Rien à copier.'; } catch { status.textContent = 'Copie impossible : utilise « Télécharger ».'; }
  });
  root.querySelector('[data-fb-download]')!.addEventListener('click', () => {
    const md = toMarkdown(readFb());
    if (!md) { status.textContent = 'Rien à télécharger.'; return; }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([md], { type: 'text/markdown' }));
    a.download = 'retours-mgi.md'; a.click(); URL.revokeObjectURL(a.href);
  });
  root.querySelector('[data-fb-clear]')!.addEventListener('click', () => {
    if (confirm('Effacer tous les retours enregistrés dans ce navigateur ?')) { store.del(LS_FB); refresh(); status.textContent = 'Retours effacés.'; }
  });

}

let vousOutside: ((e: Event) => void) | null = null;
/** Maquette C bis : les zones de contenu alternent blanc / gris, en ne comptant que les blocs réellement affichés
 *  (un bloc masqué par une option ne doit pas casser l'alternance). Le chapeau de page et la première zone restent blancs. */
function zebra() {
  const main = document.querySelector<HTMLElement>('.skin-wire main');
  if (!main) return;
  const zones: HTMLElement[] = [];
  const push = (el: Element) => {
    if (!(el instanceof HTMLElement) || el.matches('.annot')) return;
    if (el.hasAttribute('data-blk')) { Array.from(el.children).forEach(push); return; }
    zones.push(el);
  };
  Array.from(main.children).forEach(push);
  let n = 0;
  zones.forEach((el) => {
    el.classList.remove('zone-grey', 'zone-white');
    if (el.matches('.page-hero')) { el.classList.add('zone-white'); return; }
    if (el.getClientRects().length === 0) return; // masqué (option)
    el.classList.add(n % 2 === 1 ? 'zone-grey' : 'zone-white');
    n++;
  });
}

let tiltHandler: (() => void) | null = null;
let headerHandler: (() => void) | null = null;

function initPage() {
  zebra();
  /* ---- menu mobile ---- */
  const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const menu = document.getElementById('menu');
  toggle?.addEventListener('click', () => {
    const open = menu!.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  /* ---- menus dépliants (« Vous êtes ? », sous-rubriques) : au clic ; fermeture au clic ailleurs ou avec Échap ---- */
  const menus = [...document.querySelectorAll<HTMLButtonElement>('[data-menu-toggle]')]
    .map((btn) => ({ btn, panel: document.getElementById(btn.getAttribute('aria-controls')!)! }));
  const setOpen = (m: (typeof menus)[number], open: boolean) => { m.panel.hidden = !open; m.btn.setAttribute('aria-expanded', String(open)); };
  if (vousOutside) { document.removeEventListener('click', vousOutside); document.removeEventListener('keydown', vousOutside); vousOutside = null; }
  if (menus.length) {
    menus.forEach((m) => m.btn.addEventListener('click', (e) => { e.stopPropagation(); const open = m.panel.hidden; menus.forEach((x) => setOpen(x, x === m && open)); }));
    vousOutside = (e: Event) => {
      menus.forEach((m) => {
        if (m.panel.hidden) return;
        if (e.type === 'keydown') { if ((e as KeyboardEvent).key === 'Escape') { setOpen(m, false); m.btn.focus(); } return; }
        if (!m.panel.contains(e.target as Node)) setOpen(m, false);
      });
    };
    document.addEventListener('click', vousOutside);
    document.addEventListener('keydown', vousOutside);
  }

  /* ---- galerie : filtres (sans JS, tout reste visible) ---- */
  const filters = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
  filters.forEach((b) => b.addEventListener('click', () => {
    filters.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    document.querySelectorAll<HTMLElement>('[data-gallery] [data-tags]').forEach((c) => {
      c.hidden = !!b.dataset.filter && !c.dataset.tags!.split('|').includes(b.dataset.filter);
    });
  }));

  /* ---- galerie : filtre par défaut venu de l'URL (?public=Scolaire) : modifiable ensuite ---- */
  const wanted = new URLSearchParams(location.search).get('public');
  if (wanted) [...filters].find((b) => b.dataset.filter === wanted)?.click();

  /* ---- accueil B : filtre « Je suis… » ---- */
  const bRows = document.querySelector<HTMLElement>('[data-brows]');
  document.querySelectorAll<HTMLButtonElement>('[data-bfilter]').forEach((b, _i, all) => b.addEventListener('click', () => {
    all.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    if (b.dataset.bfilter) bRows?.setAttribute('data-filter', b.dataset.bfilter); else bRows?.removeAttribute('data-filter');
  }));

  /* ---- accueil : le grand logo se range dans le menu après un petit défilement ---- */
  const header = document.querySelector<HTMLElement>('.site-header[data-home]');
  if (headerHandler) { window.removeEventListener('scroll', headerHandler); headerHandler = null; }
  if (header) {
    headerHandler = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
    window.addEventListener('scroll', headerHandler, { passive: true });
    headerHandler();
  }

  /* ---- accueil C : le bandeau change d'orientation pendant le défilement ----
     En bas de l'écran il penche d'un côté, à mi-hauteur il est à plat, en haut il penche de l'autre. */
  const band = document.querySelector<HTMLElement>('.marquee');
  if (tiltHandler) { window.removeEventListener('scroll', tiltHandler); window.removeEventListener('resize', tiltHandler); tiltHandler = null; }
  if (band && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const MAX = 4; // degrés
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = band.getBoundingClientRect();
      const t = Math.min(1, Math.max(0, (r.top + r.height / 2) / window.innerHeight)); // 1 = bas de l'écran, 0 = haut
      band.style.setProperty('--tilt', ((0.5 - t) * 2 * MAX).toFixed(2) + 'deg');
    };
    tiltHandler = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener('scroll', tiltHandler, { passive: true });
    window.addEventListener('resize', tiltHandler, { passive: true });
    update();
  }

  /* ---- apparition au défilement ---- */
  const els = document.querySelectorAll<HTMLElement>('.reveal');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach((e) => io.observe(e));
}

// Après une navigation (View Transitions), la couleur choisie est réappliquée.
document.addEventListener('astro:after-swap', () => {
  try { const o = JSON.parse(store.get('mgi-opts') || '{}'); for (const k in o) document.documentElement.setAttribute('data-opt-' + k, o[k]); } catch { /* idem */ }
  const css = store.get(LS_THEME);
  if (css) document.documentElement.style.cssText = css;
  document.documentElement.classList.remove('no-js');
});
