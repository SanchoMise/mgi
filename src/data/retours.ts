// Retours de la réunion du 13 novembre 2026 (compte rendu mis à jour le 30/11) et de la consultation de l'équipe du 9/11.
// Source unique : alimente les annotations de la maquette « C bis » et le tableau « Retours » du Guide.
// statut : appliqué = fait dans la maquette · option = plusieurs réponses à comparer en direct · à trancher = question ouverte · hors maquette = design, volontairement non montré

export type Statut = 'appliqué' | 'proposition' | 'option' | 'à trancher' | 'hors maquette';

export interface Retour {
  id: string;
  retour: string;       // ce que l'équipe a dit
  statut: Statut;
  dans: string;         // ce que fait la maquette
  pages: string[];      // ids de pages où l'annoter (voir pages.ts)
  lien?: string;        // id de la page à ouvrir depuis le Guide
}

export const RETOURS: Retour[] = [
  { id: 'hybride', retour: "S'orienter vers une version hybride (C), sans renoncer à une entrée par public. A et C sont celles qui ont le plus plu ; B en menu principal est jugée confuse.", statut: 'appliqué', dans: "L'arborescence part de C : rubriques par public dans le menu, champs artistiques relayés depuis l'accueil.", pages: ['home'], lien: 'home' },
  { id: 'menu', retour: 'Menu principal : Stages ados · Formation pro · Ateliers scolaires · La Maison · Newsletter · Soutenez-nous.', statut: 'appliqué', dans: 'Les six entrées, dans cet ordre. « Écoles » devient « Ateliers scolaires », « Professionnels » devient « Formation pro ».', pages: ['home'], lien: 'home' },
  { id: 'sinscrire', retour: "« S'inscrire » : à quoi servirait un compte MGI ? Les e-mails peuvent être récoltés sans compte.", statut: 'appliqué', dans: "Le bouton « S'inscrire » disparaît. L'inscription aux stages reste sur chaque offre (HelloAsso aujourd'hui).", pages: ['stages-ados', 'tarifs-inscription'], lien: 'tarifs-inscription' },
  { id: 'vous-etes', retour: "Menu secondaire « Vous êtes ? » (Parent, Ado, Professeur·e, Relais du champ social, Entreprise, Mécène), à mi-chemin entre le pied de page discret (Philharmonie) et l'entrée trop grosse (Mom'artre).", statut: 'option', dans: 'Trois placements à comparer avec le panneau « Options » : menu déroulant, pied de page, accueil en grand.', pages: ['home'], lien: 'home' },
  { id: 'accueil', retour: "Accueil : l'Actualité la plus proche, une entrée par champ artistique (Théâtre, Photo, Vidéo), les Témoignages les plus récents.", statut: 'appliqué', dans: "Les trois blocs sont sur l'accueil, dans cet ordre.", pages: ['home'], lien: 'home' },
  { id: 'scolaires', retour: "« Ateliers scolaires » : une page spécifique, note d'intention + exemples par niveau qui pointent vers des pages Galerie.", statut: 'appliqué', dans: "Page dédiée avec la note d'intention (texte à rédiger par l'équipe) et trois niveaux qui ouvrent la galerie déjà filtrée.", pages: ['scolaires'], lien: 'scolaires' },
  { id: 'stage3e', retour: 'Le Stage de 3e dans « Stages ados » est une bonne idée ; il doit aussi apparaître dans la partie scolaire.', statut: 'appliqué', dans: 'Présent dans les deux rubriques (même page).', pages: ['stage-3e', 'scolaires', 'stages-ados'], lien: 'stage-3e' },
  { id: 'newsletter', retour: "Newsletter : dans le menu principal à la place de « S'inscrire », et aussi en pied de page avec un mini-formulaire et une phrase d'accroche (recommandation de Régis).", statut: 'appliqué', dans: "Entrée de menu, page dédiée (trois listes au choix) et mini-formulaire en pied de page. La phrase d'accroche est à valider.", pages: ['newsletter', 'home'], lien: 'newsletter' },
  { id: 'soutenir', retour: '« Soutenez-nous » : la MGI fait des campagnes de dons ; rubrique très accessible.', statut: 'appliqué', dans: 'Entrée du menu principal et bloc sur l\'accueil.', pages: ['soutenir', 'home'], lien: 'soutenir' },
  { id: 'galerie', retour: "La Galerie des ateliers, quand on y arrive depuis le scolaire, les stages ados ou le champ social, pourrait être filtrée par défaut.", statut: 'appliqué', dans: 'Les liens vers la galerie ouvrent un filtre par défaut selon la rubrique (modifiable).', pages: ['realisations'], lien: 'realisations' },
  { id: 'actualite', retour: "« Actualité » : à la fois agenda et blog ? Peut-elle aller dans Ressources ? Elle doit être visible dès l'accueil.", statut: 'option', dans: "Bloc « À venir » sur l'accueil et page Actualité (agenda + articles repris de la newsletter). Option : bloc sur l'accueil ou seulement dans Ressources.", pages: ['actualite', 'home'], lien: 'actualite' },
  { id: 'temoignages', retour: 'Les témoignages (vidéo et écrits) doivent trouver leur place ; les plus récents sur l\'accueil. Où les archiver ? Une page-catégorie « Témoignages » ?', statut: 'option', dans: "Page Témoignages et bloc de trois témoignages sur l'accueil. Option : avec ou sans bloc sur l'accueil.", pages: ['temoignages', 'home'], lien: 'temoignages' },
  { id: 'ressources', retour: "L'existence d'une partie « Ressources » n'a pas été abordée.", statut: 'à trancher', dans: 'Rubrique conservée (galerie, thèmes annuels), hors du menu principal, en pied de page.', pages: ['ressources'], lien: 'ressources' },
  { id: 'couleurs', retour: "Pas de beige. Se limiter à 1 ou 2 couleurs ? Doivent-elles changer chaque année ? Le noir et blanc est jugé radical et triste. On se projette sur un site avec beaucoup d'images.", statut: 'hors maquette', dans: 'Maquette en gris, avec des emplacements pour les images. Le design reste à reprendre après validation de l\'arborescence.', pages: [] },
  { id: 'bandeau', retour: "Bandeau qui défile avec l'apostrophe : intéressant, mais risque-t-il de devenir désuet ?", statut: 'hors maquette', dans: 'Pas de bandeau dans la maquette.', pages: [] },
];

// Réunion du 10 décembre 2026 (variante D). « proposition » = point encore ouvert, tranché par nous, à valider.
export const RETOURS_1012: Retour[] = [
  { id: 'public', retour: "Les ateliers en groupe s'adressent à l'ensemble des professionnel·les de l'enfance et de la jeunesse, plus seulement aux établissements scolaires.", statut: 'appliqué', dans: '« Ateliers scolaires » devient « Ateliers collectifs ».', pages: ['home', 'collectifs'], lien: 'collectifs' },
  { id: 'menu', retour: 'Menu : Stages ados · Formation · Ateliers collectifs · La Maison · Vous êtes ? (pas tout à fait validé).', statut: 'appliqué', dans: 'Les cinq entrées, dans cet ordre.', pages: ['home'], lien: 'home' },
  { id: 'outils', retour: '« Newsletter » et « Soutenez-nous » : accessibles mais hors du menu principal. Pictos ?', statut: 'proposition', dans: "Deux pictos avec leur libellé en haut de page, en retrait du menu : toujours visibles, et lisibles sans avoir à deviner un dessin. Aussi en pied de page ; bloc sur l'accueil.", pages: ['home', 'newsletter', 'soutenir'], lien: 'home' },
  { id: 'vous-etes', retour: '« Vous êtes ? » à la fois sur l\'accueil et dans le menu : Parent, Ados, Professeur·e, Relais du champ social, Entreprise, Mécène.', statut: 'appliqué', dans: 'Menu déroulant et bloc sur l\'accueil.', pages: ['home'], lien: 'home' },
  { id: 'accueil', retour: "Accueil : « À venir », une entrée par champ artistique, témoignages les plus récents.", statut: 'appliqué', dans: 'Les trois blocs sont sur l\'accueil.', pages: ['home'], lien: 'home' },
  { id: 'entree', retour: "Ateliers collectifs : sous-rubriques proposées (Pour voir, Parcours sur mesure, temps scolaire, champ social, vos équipes), cohérence encore à trouver.", statut: 'proposition', dans: "Trois entrées par public (temps scolaire, champ social, équipes) : un visiteur sait qui il est avant de connaître les formats. « Pour voir » (3 h) et « Sur mesure » (6 à 60 h) sont présentés comme deux formats sur chaque page.", pages: ['collectifs', 'temps-scolaire', 'relais-social', 'equipes'], lien: 'collectifs' },
  { id: 'social', retour: 'Sous-rubrique « Groupes et relais du champ social ».', statut: 'proposition', dans: "La page « Relais du champ social » devient cette sous-rubrique : un seul endroit, pas de doublon.", pages: ['relais-social'], lien: 'relais-social' },
  { id: 'equipes', retour: 'Sous-rubrique « Faire groupe avec vos équipes ».', statut: 'proposition', dans: "Une page pour les équipes des structures jeunesse et pour les entreprises ; elle remplace « Entreprises » et garde la location d'espaces.", pages: ['equipes'], lien: 'equipes' },
  { id: 'scolaire', retour: 'Sous-rubrique « Ateliers en temps scolaire ».', statut: 'proposition', dans: "Elle regroupe le mode d'emploi en classe, le parcours avec le Jeu de Paume et le stage de 3e (qui reste aussi dans Stages ados).", pages: ['temps-scolaire'], lien: 'temps-scolaire' },
  { id: 'formation', retour: '« Formation pro » devient « Formation ».', statut: 'appliqué', dans: 'Libellé changé dans le menu.', pages: ['formations'], lien: 'formations' },
  { id: 'actualite', retour: "« À venir » sur l'accueil et page « Actualité » (agenda + articles de la newsletter). Pas dans Ressources.", statut: 'appliqué', dans: 'Page Actualité distincte de Ressources.', pages: ['actualite', 'home'], lien: 'actualite' },
  { id: 'temoignages', retour: "Derniers témoignages sur l'accueil et page « Témoignages ».", statut: 'appliqué', dans: 'Bloc et page en place.', pages: ['temoignages', 'home'], lien: 'temoignages' },
  { id: 'newsletter', retour: 'Mini-formulaire newsletter en pied de page. Phrase d\'accroche à produire par la MGI.', statut: 'appliqué', dans: 'Formulaire en pied de page, accroche en attente.', pages: ['newsletter'], lien: 'newsletter' },
  { id: 'ressources', retour: "« Ressources » (sans « archives ») : captations de lectures, conférences, séminaires. Ni témoignages, ni retours d'ateliers, ni actualités.", statut: 'appliqué', dans: "Rubrique redéfinie, avec l'exemple Vimeo.", pages: ['captations'], lien: 'captations' },
  { id: 'acces', retour: "Ressources n'est pas dans le menu principal ; rubrique rare et irrégulière.", statut: 'proposition', dans: "Accès par le pied de page : une rubrique rarement alimentée ne doit pas occuper le menu.", pages: ['captations'], lien: 'captations' },
  { id: 'galerie', retour: "Les retours d'ateliers ne vont pas dans Ressources (la galerie s'y trouvait).", statut: 'proposition', dans: "La Galerie des ateliers passe dans Ateliers collectifs : c'est là qu'elle sert à convaincre, déjà filtrée selon le public.", pages: ['realisations', 'collectifs'], lien: 'realisations' },
  { id: 'themes', retour: 'Les thèmes annuels étaient rangés dans Ressources.', statut: 'proposition', dans: "Ils passent dans La Maison : ils racontent le projet du lieu, saison après saison.", pages: ['themes', 'maison'], lien: 'themes' },
];

export const retoursFor = (pageId: string, reunion: '1312' | '1012' = '1312'): Retour[] =>
  (reunion === '1012' ? RETOURS_1012 : RETOURS).filter((r) => r.pages.includes(pageId));
