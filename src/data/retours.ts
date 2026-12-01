// Retours de la réunion du 13 novembre 2026 (compte rendu mis à jour le 30/11) et de la consultation de l'équipe du 9/11.
// Source unique : alimente les annotations de la maquette « C bis » et le tableau « Retours » du Guide.
// statut : appliqué = fait dans la maquette · option = plusieurs réponses à comparer en direct · à trancher = question ouverte · hors maquette = design, volontairement non montré

export type Statut = 'appliqué' | 'option' | 'à trancher' | 'hors maquette';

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

export const retoursFor = (pageId: string): Retour[] => RETOURS.filter((r) => r.pages.includes(pageId));
