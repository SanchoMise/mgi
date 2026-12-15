// Arborescences : chaque variante place les pages du registre (pages.ts) à une URL et dans un menu.
// Pour ajouter une variante : ajouter une entrée dans VARIANTS (voir README, « Ajouter une variante »).
import { getPage, formationIds } from './pages';

export interface Node {
  id: string;
  slug?: string;      // remplace le slug par défaut de la page dans cette variante
  label?: string;     // remplace le libellé de menu dans cette variante
  nav?: boolean;      // false : absent du menu principal (présent dans le pied de page)
  galleryFilter?: string; // affiche un lien vers la galerie des ateliers, déjà filtrée sur ce public
  cards?: string[];       // pour un hub : remplace les pages mises en avant
  formats?: boolean;      // affiche les deux formats d'ateliers collectifs (voir Formats.astro)
  children?: Node[];
}

export interface Variant {
  key: string;        // préfixe d'URL : /c/…
  name: string;       // « Variante C »
  tagline: string;
  description: string;
  root: Node;         // la racine est toujours la page « home »
  cta?: string;       // page du bouton d'action de l'en-tête (défaut : inscription / stages)
  skin?: 'bold';      // habillage graphique : « bold » = aplats, titres géants, coupes en biais (voir global.css, .skin-bold)
  defaultSeason?: string; // saison de theme.json appliquée par défaut dans cette variante
  secondary?: { title: string; items: { id: string; label: string; sub?: string }[] };  // menu « Vous êtes ? »
  discover?: { title: string; ids: string[] };  // colonne supplémentaire du pied de page
  short?: string;       // libellé court du sélecteur (défaut : la clé en majuscules)
  wire?: boolean;       // maquette sans design (gris, sans images, sans animations) : voir wire.css
  noCta?: boolean;      // pas de bouton d'action dans l'en-tête
  footerNewsletter?: boolean; // mini-formulaire newsletter en pied de page
  annotations?: boolean;      // encarts « retour de la réunion » en haut de chaque page (retours.ts)
  options?: boolean;          // panneau « Options » : réponses alternatives à comparer en direct
  sousMenus?: string[];       // rubriques du menu dont les sous-pages se déplient
  outils?: string[];          // pages en accès rapide (picto + libellé) dans l'en-tête, hors menu
  reunion?: '1312' | '1012';  // quels retours annoter (retours.ts) ; défaut : 13/11
}

const f = (slug: string): Node => ({ id: `formation-${slug}` });
const formationNodes = (): Node[] => formationIds.map((id) => ({ id }));

const maison: Node = {
  id: 'maison',
  children: [{ id: 'qui-sommes-nous' }, { id: 'equipe' }, { id: 'partenaires' }, { id: 'presse' }, { id: 'lieu-acces' }, { id: 'contact' }],
};

const ALL: Variant[] = [
  {
    key: 'a',
    name: 'Variante A',
    tagline: 'Par public',
    description: 'Un hub par visiteur : Parents et ados, Enseignants et écoles, Professionnels, La Maison. La discipline n\'est jamais une entrée.',
    root: {
      id: 'home',
      children: [
        {
          id: 'stages-ados', slug: 'parents-ados', label: 'Parents et ados',
          children: [
            { id: 'stage-photo', slug: 'stage-photo' }, { id: 'stage-video', slug: 'stage-video' }, { id: 'stage-theatre', slug: 'stage-theatre' },
            { id: 'samedis' }, { id: 'stage-3e' }, { id: 'tarifs-inscription' },
          ],
        },
        {
          id: 'ecoles', label: 'Enseignants et écoles',
          children: [
            { id: 'ateliers-classe' }, { id: 'parcours-croises' },
            { id: 'realisations', children: [{ id: 'real-cines' }, { id: 'real-etranges' }] },
          ],
        },
        { id: 'formations', slug: 'professionnels', label: 'Professionnels', children: [...formationNodes(), { id: 'accueil-espaces' }, { id: 'artistes' }] },
        { ...maison, children: [...maison.children!, { id: 'ressources', children: [{ id: 'agenda' }, { id: 'themes' }] }] },
      ],
    },
  },
  {
    key: 'b',
    name: 'Variante B',
    tagline: 'Par discipline',
    description: 'Une page forte par discipline (photo, vidéo, théâtre…) qui regroupe stages, formations et ateliers scolaires.',
    root: {
      id: 'home',
      children: [
        { id: 'disc-photo', children: [{ id: 'stage-photo', slug: 'stage-ados' }, f('cyanotype'), f('stenope')] },
        { id: 'disc-video', children: [{ id: 'stage-video', slug: 'stage-ados' }, f('cinema-animation'), f('realisation-audiovisuelle')] },
        { id: 'disc-theatre', children: [{ id: 'stage-theatre', slug: 'stage-ados' }, f('oral-aisance-impact'), f('theatre-3-6-ans-album')] },
        { id: 'disc-son', nav: false, children: [f('creation-sonore')] },
        { id: 'disc-danse', nav: false, children: [f('mouvement-danse')] },
        { id: 'stages-ados', label: 'Calendrier', children: [{ id: 'samedis' }, { id: 'stage-3e' }, { id: 'tarifs-inscription' }] },
        { id: 'formations', label: 'Formations', children: [{ id: 'accueil-espaces' }, { id: 'artistes' }] },
        { id: 'ecoles', children: [{ id: 'ateliers-classe' }, { id: 'parcours-croises' }] },
        maison,
        { id: 'ressources', nav: false, children: [{ id: 'realisations', children: [{ id: 'real-cines' }, { id: 'real-etranges' }] }, { id: 'agenda' }, { id: 'themes' }] },
      ],
    },
  },
  {
    key: 'c',
    name: 'Variante C',
    tagline: 'Hybride (recommandée)',
    description: 'Hub par public en entrée, et pages disciplines sous chaque hub (/stages-ados/photo/) pour le référencement.',
    root: {
      id: 'home',
      children: [
        { id: 'stages-ados', children: [{ id: 'stage-photo' }, { id: 'stage-video' }, { id: 'stage-theatre' }, { id: 'samedis' }, { id: 'stage-3e' }, { id: 'tarifs-inscription' }] },
        { id: 'formations', children: [...formationNodes(), { id: 'accueil-espaces' }, { id: 'artistes' }] },
        { id: 'ecoles', children: [{ id: 'ateliers-classe' }, { id: 'parcours-croises' }] },
        maison,
        { id: 'ressources', nav: false, children: [{ id: 'realisations', children: [{ id: 'real-cines' }, { id: 'real-etranges' }] }, { id: 'agenda' }, { id: 'themes' }] },
      ],
    },
  },
  {
    key: 'd0',
    name: 'Variante D (13/11)',
    tagline: 'Après la réunion du 13/11',
    description: 'Hybride (C) avec un menu secondaire « Vous êtes ? », les champs artistiques relayés depuis l\'accueil, une Actualité et des Témoignages, Newsletter et Soutenez-nous dans le menu principal.',
    cta: 'soutenir',
    defaultSeason: 'mgi-violet',
    secondary: {
      title: 'Vous êtes ?',
      items: [
        { id: 'tarifs-inscription', label: 'Parent', sub: 'Tarifs et inscription' },
        { id: 'stages-ados', label: 'Ado', sub: 'Stages et ateliers' },
        { id: 'scolaires', label: 'Professeur·e', sub: 'Ateliers scolaires' },
        { id: 'relais-social', label: 'Relais du champ social' },
        { id: 'entreprises', label: 'Entreprise', sub: 'Team building, location' },
        { id: 'soutenir', label: 'Mécène', sub: 'Soutenir la MGI' },
      ],
    },
    discover: { title: 'À découvrir', ids: ['actualite', 'temoignages', 'disc-theatre', 'disc-photo', 'disc-video', 'realisations'] },
    root: {
      id: 'home',
      children: [
        { id: 'stages-ados', galleryFilter: 'Ateliers vacances', children: [{ id: 'stage-photo' }, { id: 'stage-video' }, { id: 'stage-theatre' }, { id: 'samedis' }, { id: 'stage-3e' }, { id: 'tarifs-inscription' }] },
        { id: 'formations', slug: 'formation-pro', label: 'Formation pro', children: [...formationNodes(), { id: 'artistes' }] },
        { id: 'scolaires', galleryFilter: 'Scolaire', children: [{ id: 'ateliers-classe' }, { id: 'parcours-croises' }] },
        maison,
        { id: 'newsletter' },
        { id: 'soutenir', nav: false },
        { id: 'actualite', nav: false },
        { id: 'temoignages', nav: false },
        { id: 'disc-theatre', nav: false }, { id: 'disc-photo', nav: false }, { id: 'disc-video', nav: false },
        { id: 'relais-social', nav: false, galleryFilter: 'Champ social' },
        { id: 'entreprises', nav: false, children: [{ id: 'accueil-espaces' }] },
        { id: 'ressources', nav: false, children: [{ id: 'realisations', children: [{ id: 'real-cines' }, { id: 'real-etranges' }] }, { id: 'themes' }] },
      ],
    },
  },
];

// Variante E : même arborescence que D, habillage plus tranché (inspiré de _pige : aplats de couleur, titres géants, biais).
const D = ALL.find((v) => v.key === 'd0')!;
ALL.push({
  ...D,
  key: 'e',
  name: 'Variante E',
  tagline: 'D, design affirmé',
  description: 'Arborescence de la variante D avec un design plus assumé : aplats de couleur vive, titres géants en capitales, coupes en biais, onglets colorés.',
  skin: 'bold',
  defaultSeason: 'mgi-rose',
});

// ---------------------------------------------------------------------------------------------
// Variante C bis : C mise à jour avec les retours de la réunion du 13/11 (CR du 30/11), en MAQUETTE sans design.
// Même arborescence que D, mais menu principal exactement celui du compte rendu (6 entrées, sans « S'inscrire »).
const cbisRoot: Node = structuredClone(D.root);
const soutenir = cbisRoot.children!.find((n) => n.id === 'soutenir');
if (soutenir) delete soutenir.nav;
ALL.splice(ALL.findIndex((v) => v.key === 'c') + 1, 0, {
  ...D,
  key: 'cbis',
  short: 'C bis',
  name: 'Variante C bis',
  tagline: 'C mise à jour (maquette)',
  description: "C mise à jour avec les retours de la réunion du 13/11 : menu principal acté, « Vous êtes ? », Actualité et Témoignages sur l'accueil, page Ateliers scolaires, Newsletter et Soutenez-nous. Maquette neutre, sans design.",
  root: cbisRoot,
  skin: undefined,
  defaultSeason: undefined,
  cta: undefined,
  noCta: true,
  wire: true,
  footerNewsletter: true,
  annotations: true,
  options: true,
});

// ---------------------------------------------------------------------------------------------
// Variante D : C bis avec les décisions de la réunion du 10/12. Les points encore ouverts sont tranchés
// par une proposition, argumentée dans les encarts (retours.ts, RETOURS_1012). C bis reste telle quelle.
const maisonD: Node = {
  id: 'maison',
  cards: ['qui-sommes-nous', 'equipe', 'partenaires', 'presse', 'lieu-acces', 'contact', 'themes'],
  children: [...maison.children!, { id: 'themes' }],
};
ALL.splice(ALL.findIndex((v) => v.key === 'cbis') + 1, 0, {
  key: 'd',
  name: 'Variante D',
  tagline: 'Après la réunion du 10/12',
  description: "C bis avec les choix validés le 10/12, et une proposition argumentée pour chaque point encore ouvert (Ateliers collectifs, galerie, Ressources, Newsletter et Soutenez-nous). Maquette neutre, sans design.",
  wire: true,
  noCta: true,
  footerNewsletter: true,
  annotations: true,
  reunion: '1012',
  outils: ['newsletter', 'soutenir'],
  sousMenus: ['collectifs'],
  secondary: {
    title: 'Vous êtes ?',
    items: [
      { id: 'tarifs-inscription', label: 'Parent', sub: 'Tarifs et inscription' },
      { id: 'stages-ados', label: 'Ados', sub: 'Stages et ateliers' },
      { id: 'temps-scolaire', label: 'Professeur·e', sub: 'Ateliers en temps scolaire' },
      { id: 'relais-social', label: 'Relais du champ social', sub: 'Groupes et structures' },
      { id: 'equipes', label: 'Entreprise', sub: 'Faire groupe avec vos équipes' },
      { id: 'soutenir', label: 'Mécène', sub: 'Soutenir la MGI' },
    ],
  },
  discover: { title: 'À découvrir', ids: ['actualite', 'temoignages', 'captations', 'disc-theatre', 'disc-photo', 'disc-video', 'newsletter', 'soutenir'] },
  root: {
    id: 'home',
    children: [
      { id: 'stages-ados', galleryFilter: 'Ateliers vacances', children: [{ id: 'stage-photo' }, { id: 'stage-video' }, { id: 'stage-theatre' }, { id: 'samedis' }, { id: 'stage-3e' }, { id: 'tarifs-inscription' }] },
      { id: 'formations', slug: 'formation', label: 'Formation', children: [...formationNodes(), { id: 'artistes' }] },
      {
        id: 'collectifs',
        children: [
          { id: 'temps-scolaire', galleryFilter: 'Scolaire', formats: true, children: [{ id: 'ateliers-classe' }, { id: 'parcours-croises' }] },
          { id: 'relais-social', slug: 'champ-social', label: 'Groupes et relais du champ social', galleryFilter: 'Champ social', formats: true },
          { id: 'equipes', formats: true, children: [{ id: 'accueil-espaces' }] },
          { id: 'realisations', children: [{ id: 'real-cines' }, { id: 'real-etranges' }] },
        ],
      },
      maisonD,
      { id: 'newsletter', nav: false },
      { id: 'soutenir', nav: false },
      { id: 'actualite', nav: false },
      { id: 'temoignages', nav: false },
      { id: 'captations', nav: false },
      { id: 'disc-theatre', nav: false }, { id: 'disc-photo', nav: false }, { id: 'disc-video', nav: false },
    ],
  },
});

// Variantes retirées du site (réunion du 10/12 : on ne montre pas le design). Les fichiers sont conservés : pour les remettre,
// il suffit de les enlever de cette liste.
export const ARCHIVED_KEYS = ['d0', 'e'];
export const VARIANTS: Variant[] = ALL.filter((v) => !ARCHIVED_KEYS.includes(v.key));

export const DEFAULT_VARIANT = 'c';
export const getVariant = (key: string): Variant => {
  const v = VARIANTS.find((x) => x.key === key);
  if (!v) throw new Error(`Variante inconnue : ${key}`);
  return v;
};

export interface Entry {
  id: string;
  segments: string[];     // slugs depuis la racine
  path: string;           // /c/stages-ados/photo/
  parent: string | null;
  label: string;
  depth: number;
  node: Node;
}

const cache = new Map<string, Map<string, Entry>>();

export function indexVariant(key: string): Map<string, Entry> {
  if (cache.has(key)) return cache.get(key)!;
  const v = getVariant(key);
  const out = new Map<string, Entry>();
  const walk = (node: Node, segs: string[], parent: string | null, depth: number) => {
    const page = getPage(node.id);
    const segments = depth === 0 ? [] : [...segs, node.slug ?? page.slug];
    const path = `/${key}/${segments.join('/')}${segments.length ? '/' : ''}`;
    if (out.has(node.id)) throw new Error(`Page en double dans la variante ${key} : ${node.id}`);
    out.set(node.id, { id: node.id, segments, path, parent, label: node.label ?? page.label, depth, node });
    node.children?.forEach((c) => walk(c, segments, node.id, depth + 1));
  };
  walk(v.root, [], null, 0);
  const seen = new Map<string, string>();
  for (const e of out.values()) {
    if (seen.has(e.path)) throw new Error(`URL en double dans la variante ${key} : ${e.path}`);
    seen.set(e.path, e.id);
  }
  cache.set(key, out);
  return out;
}

export const pathOf = (key: string, id: string): string | undefined => indexVariant(key).get(id)?.path;

export function ancestors(key: string, id: string): Entry[] {
  const idx = indexVariant(key);
  const chain: Entry[] = [];
  let cur = idx.get(id);
  while (cur) { chain.unshift(cur); cur = cur.parent ? idx.get(cur.parent) : undefined; }
  return chain;
}

export const mainNav = (key: string): Entry[] =>
  (indexVariant(key).get('home')!.node.children ?? [])
    .filter((n) => n.nav !== false)
    .map((n) => indexVariant(key).get(n.id)!);

export const footerNav = (key: string): Entry[] =>
  (indexVariant(key).get('home')!.node.children ?? []).map((n) => indexVariant(key).get(n.id)!);

export const childrenOf = (key: string, id: string): Entry[] =>
  (indexVariant(key).get(id)?.node.children ?? []).map((n) => indexVariant(key).get(n.id)!);

/** Page équivalente dans une autre variante ; à défaut, première page liée présente, sinon l'accueil. */
export function equivalentPath(key: string, id: string): string {
  const idx = indexVariant(key);
  if (idx.has(id)) return idx.get(id)!.path;
  const page = getPage(id);
  for (const rel of page.related ?? []) if (idx.has(rel)) return idx.get(rel)!.path;
  return idx.get('home')!.path;
}

/** Nombre de clics depuis l'accueil (profondeur dans l'arbre). */
export const clicks = (key: string, id: string): number | undefined => indexVariant(key).get(id)?.depth;
