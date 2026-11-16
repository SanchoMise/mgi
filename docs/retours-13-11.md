# Retours MGI du 13 novembre 2026 : ce qui est décidé, ce qui reste ouvert

Source : `Retours-MGI/cr_reunion_arborescence13112026_envoi .docx` (compte rendu de réunion). Traduit dans la **variante D** du prototype (`/d/`). Les variantes A, B et C restent inchangées.

## Décidé par l'équipe

- **A (par public) et C (hybride)** ont le plus d'adhésion. **B (par champ artistique) dans le menu principal rend l'activité confuse** : l'idée est gardée, mais ailleurs (relais sur l'accueil).
- **Version hybride avec un menu secondaire « Vous êtes ? »** (Parent, Ado, Professeur·e, Relais du champ social, Entreprise, Mécène). Taille à trouver entre la Philharmonie (discret, pied de page) et Mom'artre (trop gros, à l'entrée).
- **Menu principal :** Stages ados · Formation pro · Ateliers scolaires · La Maison · Newsletter · Soutenez-nous.
- **« Ateliers scolaires »** remplace « Écoles » (qui cloisonne à l'enfance). Page dédiée : note d'intention + exemples par niveau qui pointent vers la galerie.
- **« S'inscrire » et compte MGI : abandonnés.** Les e-mails se collectent sans compte. La newsletter prend la place dans le menu.
- **Stage de 3e** dans « Stages ados » **et** dans la partie scolaire.
- **Accueil :** actualité la plus proche, entrées Théâtre / Photo / Vidéo, témoignages récents.
- **Galerie des ateliers filtrée par défaut** selon la section d'où l'on vient (scolaire, stages ados, champ social).

## Ce que montre la variante D

| Demande | Dans le prototype |
|---|---|
| Menu principal | En-tête : 5 liens + bouton « Soutenez-nous » |
| « Vous êtes ? » | Puces de taille moyenne sous le hero + liste discrète en pied de page (`VousEtes.astro`, `size="home"` / `"footer"`) |
| Champs artistiques | 3 grandes entrées sur l'accueil vers `/d/theatre/`, `/d/photo/`, `/d/video/` |
| Ateliers scolaires | `/d/ateliers-scolaires/` : note d'intention, 3 niveaux → galerie filtrée, mode d'emploi, parcours croisés, stage de 3e |
| Actualité | `/d/actualite/` : agenda + actualités sur la même page ; 3 prochains événements sur l'accueil |
| Témoignages | `/d/temoignages/` + 3 aperçus sur l'accueil |
| Newsletter | `/d/newsletter/` : une adresse, 3 listes au choix, sans compte |
| Soutenez-nous | `/d/soutenez-nous/` : bouton HelloAsso |
| Relais du champ social, Entreprises | `/d/relais-champ-social/`, `/d/entreprises/` (+ location d'espaces) |
| Galerie filtrée | Lien « Voir les réalisations : … » (`?public=Scolaire`), filtre modifiable ensuite |
| Couleurs | Saison par défaut de la D : **Violet MGI** (plus de beige) ; les saisons restent testables dans « Couleurs » |

## Questions encore ouvertes

1. **Placement de l'Actualité** : sur l'accueil + pied de page pour l'instant (pas dans le menu). Agenda et blog sur la même page ? Peut-elle aller dans « Ressources » (la MGI s'est posé la question) ?
2. **Témoignages** : une page-catégorie « Témoignages » avec archives ? Qui fournit les interviews vidéo ?
3. **Ressources** (blog, thèmes annuels) : non abordées en réunion. Gardées en pied de page.
4. **Parent vs Ado** dans « Vous êtes ? » : deux entrées vers des pages différentes (Tarifs et inscription / Stages), à confirmer.
5. **Couleurs** : 1 ou 2 couleurs fixes, ou saison par saison (fastidieux) ? Noir et blanc jugé radical et triste. Le bandeau défilant avec apostrophe plaît mais pourrait vieillir.
6. **Site avec beaucoup d'images** : prévoir une banque de photos et vidéos en boucle (toutes les images du prototype sont des visuels de remplacement).
7. **Mode d'inscription** aux stages, formations et événements : lien ou embed HelloAsso (hypothèse du prototype), sans compte MGI.
8. **Rendez-vous découverte (visite) et séance « Pour Voir »** (premier questionnaire) : à placer dans « Ateliers scolaires ».
