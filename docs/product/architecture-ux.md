# Architecture UX — Plateforme BWT
## Beninese Women In Tech

**Version** : 1.0  
**Date** : Décembre 2026  
**Statut** : Validé  
**Décisions structurantes** :
- Navigation membre : sidebar fixe (desktop) + bottom bar (mobile)
- Pages dynamiques : URL partagées, contenu conditionnel selon statut de connexion

---

## Table des matières

1. [Arborescences complètes](#1-arborescences-complètes)
2. [Systèmes de navigation](#2-systèmes-de-navigation)
3. [Fiches pages détaillées](#3-fiches-pages-détaillées)
4. [Parcours utilisateurs](#4-parcours-utilisateurs)
5. [États particuliers](#5-états-particuliers)
6. [Synthèse](#6-synthèse)

---

## 1. Arborescences complètes

### 1.1 Espace public

```
/ (Racine)
│
├── /                              → Accueil
├── /a-propos                      → À propos de BWT
│   └── /a-propos#equipe           → Ancre : L'équipe (section dans la même page)
├── /membres                       → Annuaire public des membres
│   └── /membres/[slug]            → Profil public d'une membre (page dynamique)
├── /opportunites                  → Liste des opportunités
│   └── /opportunites/[slug]       → Détail d'une opportunité (page dynamique)
├── /evenements                    → Liste des événements
│   └── /evenements/[slug]         → Détail d'un événement (page dynamique)
├── /actualites                    → Liste des articles
│   └── /actualites/[slug]         → Détail d'un article (page dynamique)
├── /partenaires                   → Page partenaires
├── /rejoindre                     → Page "Rejoindre BWT"
│   ├── /rejoindre/candidature     → Formulaire de candidature
│   └── /rejoindre/confirmation    → Confirmation de soumission (post-envoi)
├── /contact                       → Formulaire de contact
│
├── /connexion                     → Page de connexion
├── /mot-de-passe-oublie           → Formulaire de réinitialisation du mot de passe
├── /reinitialiser-mot-de-passe/[token]  → Page de saisie du nouveau mot de passe
├── /activation/[token]            → Page d'activation du compte (lien email)
│
├── /mentions-legales              → Mentions légales
├── /politique-de-confidentialite  → Politique de confidentialité
└── /conditions-utilisation        → Conditions d'utilisation
```

---

### 1.2 Espace membre

```
/espace-membre/
│
├── /espace-membre/tableau-de-bord           → Tableau de bord personnel
│
├── /espace-membre/profil                    → Mon profil (édition)
│   ├── /espace-membre/profil/apercu         → Prévisualisation du profil public
│   └── /espace-membre/profil/confidentialite → Paramètres de confidentialité
│
├── /espace-membre/membres                   → Annuaire complet (membres connectées)
│   └── /membres/[slug]                      → Profil d'une membre (URL publique partagée)
│
├── /espace-membre/opportunites              → Opportunités (vue membre enrichie)
│   ├── /espace-membre/opportunites/sauvegardees  → Mes opportunités sauvegardées
│   └── /opportunites/[slug]                 → Détail opportunité (URL publique partagée)
│
├── /espace-membre/evenements                → Événements (vue membre)
│   └── /evenements/[slug]                   → Détail événement (URL publique partagée)
│
└── /espace-membre/parametres               → Paramètres du compte
    ├── /espace-membre/parametres/compte     → Email, mot de passe
    ├── /espace-membre/parametres/notifications → Préférences de notifications
    ├── /espace-membre/parametres/confidentialite → Visibilité du profil
    └── /espace-membre/parametres/donnees    → Mes données, suppression
```

> **Principe** : les pages de détail (profil, opportunité, événement, article) utilisent les mêmes URL publiques. Le contenu affiché s'adapte selon le statut de connexion de la visiteuse (affichage conditionnel, pas de page dupliquée). Ce choix favorise le SEO et simplifie l'architecture technique.

---

### 1.3 Espace administration

```
/admin/
│
├── /admin/                                  → Tableau de bord admin
│
├── /admin/candidatures                      → Liste des candidatures
│   └── /admin/candidatures/[id]             → Détail d'une candidature
│
├── /admin/membres                           → Liste des membres
│   └── /admin/membres/[id]                  → Fiche membre (vue admin)
│
├── /admin/opportunites                      → Liste des opportunités
│   ├── /admin/opportunites/nouvelle         → Créer une opportunité
│   └── /admin/opportunites/[id]/modifier    → Modifier une opportunité
│
├── /admin/evenements                        → Liste des événements
│   ├── /admin/evenements/nouveau            → Créer un événement
│   └── /admin/evenements/[id]/modifier      → Modifier un événement
│
├── /admin/actualites                        → Liste des articles
│   ├── /admin/actualites/nouvel-article     → Créer un article
│   └── /admin/actualites/[id]/modifier      → Modifier un article
│
├── /admin/partenaires                       → Gestion des partenaires
│   ├── /admin/partenaires/nouveau           → Ajouter un partenaire
│   └── /admin/partenaires/[id]/modifier     → Modifier un partenaire
│
├── /admin/roles                             → Gestion des rôles (super-admin uniquement)
│
└── /admin/parametres                        → Paramètres de la plateforme (super-admin)
```

---

## 2. Systèmes de navigation

### 2.1 Navigation publique (header)

```
Logo BWT  |  Communauté ▾   Opportunités   Événements   Actualités  |  Rejoindre BWT   Connexion
```

**Menu "Communauté" (dropdown)** :
- À propos de BWT
- Notre équipe → /a-propos#equipe
- Nos membres → /membres
- Nos partenaires → /partenaires

**Comportements** :
- Sur mobile : menu hamburger → navigation verticale.
- Si connectée : "Rejoindre BWT" disparaît, "Connexion" devient "Mon espace" (dropdown : Tableau de bord / Mon profil / Déconnexion).
- Le bouton "Rejoindre BWT" est visuellement distinct (CTA principal, couleur primaire, style plein).

---

### 2.2 Navigation de l'espace membre

**Desktop — Sidebar fixe à gauche**

```
[Avatar + Prénom]
─────────────────
Tableau de bord
Mon profil
  └ Aperçu public
  └ Confidentialité
Membres
Opportunités
  └ Sauvegardées
Événements
─────────────────
Paramètres
Déconnexion
```

**Mobile — Bottom navigation bar**

```
[ Accueil ]  [ Membres ]  [ Opportunités ]  [ Profil ]  [ ··· Plus ]
```

Le menu "Plus" donne accès à : Événements, Paramètres, Déconnexion.

**Indicateur** : un point ou badge sur "Mon profil" si le profil est incomplet.

---

### 2.3 Navigation de l'espace administration

**Sidebar fixe, toujours visible sur desktop**

```
Logo BWT Admin
─────────────────
Tableau de bord
Candidatures  [badge : nombre en attente]
Membres
─────────────────
Opportunités
Événements
Actualités
Partenaires
─────────────────
Rôles          [super-admin uniquement]
Paramètres     [super-admin uniquement]
─────────────────
← Retour au site
Déconnexion
```

**Comportements** :
- Le badge sur "Candidatures" affiche le nombre de dossiers en attente — priorité visuelle immédiate.
- Les items réservés à la super-admin sont masqués pour les modératrices.
- "Retour au site" ouvre l'espace public dans le même onglet.

---

## 3. Fiches pages détaillées

---

### PAGE 01 — Accueil `/`

**Objectif** : créer une première impression forte, communiquer l'essentiel de BWT, orienter chaque visiteuse vers la bonne action.

**Utilisatrices** : toutes.

| Section | Composant | Contenu |
|---|---|---|
| Hero | Bloc pleine largeur | Accroche, tagline, 2 CTA : "Rejoindre BWT" + "Découvrir la communauté" |
| Chiffres clés | 3 blocs statistiques | Membres actives, Pays représentés, Événements organisés (données dynamiques) |
| Les 3 piliers | 3 cartes icône + texte | Visibilité / Réseau / Opportunités avec description courte |
| Membres en vedette | Grille de 3 à 6 cartes profil | Photo, prénom, domaine, ville — lien vers profil |
| Dernières opportunités | Liste de 3 cartes | Titre, type, date limite, lien |
| Prochain événement | Carte événement mise en avant | Visuel, titre, date, lieu, lien |
| Partenaires | Bandeau de logos | Logos cliquables |
| CTA final | Bloc de conversion | "Prête à rejoindre BWT ?" + bouton candidature |

**Actions** : navigation vers profil membre, opportunité, événement, "/rejoindre", "/membres".

**États particuliers** :

| État | Affichage |
|---|---|
| Aucun membre en vedette | Section masquée |
| Aucune opportunité récente | "Aucune opportunité pour le moment — revenez bientôt" |
| Aucun événement à venir | Section masquée ou événement passé récent |
| Utilisatrice connectée | CTA "Rejoindre BWT" remplacé par "Mon espace membre" |

---

### PAGE 02 — À propos `/a-propos`

**Objectif** : crédibilité institutionnelle, histoire de BWT, humaniser l'équipe.

| Section | Contenu |
|---|---|
| En-tête | Titre, sous-titre, image |
| Notre histoire | Genèse de BWT, contexte africain |
| Mission et vision | Description longue des 3 piliers |
| Nos valeurs | 4 à 6 valeurs avec icône et description |
| L'équipe | Grille : photo, prénom, nom, rôle, lien professionnel optionnel |
| Nos engagements | Ce que BWT promet à ses membres |
| CTA | "Rejoindre la communauté" |

**États particuliers** :

| État | Affichage |
|---|---|
| Aucun membre d'équipe configuré | Section équipe masquée |
| Photo manquante | Avatar générique avec initiales |

---

### PAGE 03 — Annuaire public `/membres`

**Objectif** : donner une vision concrète et humaine de la communauté.

| Section | Composant | Contenu |
|---|---|---|
| En-tête | Titre + compteur | "Nos membres" + nombre de profils publics |
| Filtres | Barre de filtres | Domaine, Pays/Ville, Recherche textuelle |
| Grille membres | Cards membres | Photo/avatar, prénom (+ nom si consenti), domaine, ville, badge disponibilité |
| Pagination | Navigation paginée | 12 ou 24 membres par page |
| CTA bas de page | Bloc | "Vous souhaitez apparaître ici ? Rejoignez BWT" |

**Actions** : filtrer, rechercher, cliquer sur une carte → profil public.

**États particuliers** :

| État | Affichage |
|---|---|
| Aucun résultat pour les filtres | "Aucun profil ne correspond à vos critères. Essayez de modifier vos filtres." |
| Annuaire vide | Message d'invitation + CTA candidature |
| Chargement | Skeleton cards animées |

---

### PAGE 04 — Profil public `/membres/[slug]`

**Objectif** : page professionnelle personnalisée, partageable, carte de visite numérique.

**Contenu conditionnel selon statut de connexion** :
- Visiteuse anonyme : profil public complet, formulaire de contact si activé, invitation à rejoindre BWT.
- Membre connectée : même contenu + accès aux champs supplémentaires rendus visibles aux membres.

| Section | Composant | Contenu |
|---|---|---|
| En-tête profil | Bloc identité | Photo, prénom/nom, titre, domaines, ville/pays, badge disponibilité |
| Biographie | Bloc texte | Description libre |
| Compétences | Tags | Liste des compétences |
| Projets | Cartes projets | Titre, description, lien, image optionnelle |
| Liens professionnels | Boutons icônes | LinkedIn, GitHub, Portfolio, Twitter, Autre |
| Contact | Bouton + modal | "Contacter [Prénom]" → formulaire modal si activé |
| Partage | Bouton | Copier l'URL dans le presse-papier |

**États particuliers** :

| État | Affichage |
|---|---|
| Profil public désactivé | "Ce profil n'est pas disponible publiquement" + lien annuaire |
| Membre inactive | "Ce profil n'est plus disponible" |
| Sections vides (bio, projets) | Sections masquées, pas de blocs vides |
| Formulaire de contact désactivé | Bouton "Contacter" absent |
| Formulaire envoyé | Message de confirmation dans la modal |

---

### PAGE 05 — Opportunités `/opportunites`

**Objectif** : centraliser les opportunités, accès rapide et filtré.

| Section | Composant | Contenu |
|---|---|---|
| En-tête | Titre + sous-titre | "Opportunités" + accroche |
| Filtres | Barre de filtres | Type, Domaine/Tags, Pays/Région |
| Tri | Sélecteur | Par date limite (défaut) / Date de publication |
| Liste | Cards opportunités | Type (badge coloré), titre, organisation, pays, date limite, tags |
| Pagination | Navigation | 10 ou 20 par page |
| Bannière membres | Bloc informatif (si non connectée) | "Certaines opportunités sont réservées aux membres. [Rejoindre BWT]" |

**États particuliers** :

| État | Affichage |
|---|---|
| Aucun résultat | "Aucune opportunité ne correspond à vos critères." |
| Opportunité expirée (archives) | Badge "Expirée" affiché en grisé |
| Chargement | Skeleton cards |

---

### PAGE 06 — Détail opportunité `/opportunites/[slug]`

**Objectif** : toutes les informations pour évaluer et postuler à une opportunité.

| Section | Contenu |
|---|---|
| En-tête | Type (badge), titre, organisation, date de publication |
| Méta | Pays/Région, Date limite, Tags |
| Description | Contenu complet (texte enrichi) |
| CTA principal | "Postuler / En savoir plus" → lien externe |
| Partage | Copier le lien |
| Sauvegarde | Icône marque-page (membres connectées uniquement) |
| Navigation | ← Retour aux opportunités |

**États particuliers** :

| État | Affichage |
|---|---|
| Opportunité expirée | Bannière "Date limite dépassée" — CTA désactivé |
| Membres uniquement (non connectée) | Contenu masqué + bannière "Connectez-vous ou rejoignez BWT" |
| Slug invalide | Page 404 avec lien retour |

---

### PAGE 07 — Événements `/evenements`

**Objectif** : présenter les événements BWT, passés et à venir.

| Section | Contenu |
|---|---|
| Onglets | "À venir" (défaut) / "Passés" |
| Filtres | Type (En ligne / Présentiel / Hybride) |
| Cards événements | Visuel, titre, date, type, lieu/format |
| Badge | "Membres uniquement" sur les événements restreints |

**États particuliers** :

| État | Affichage |
|---|---|
| Aucun événement à venir | "Aucun événement programmé. Consultez nos événements passés." |
| Événement membres (non connectée) | Card visible, CTA verrouillé + invitation |

---

### PAGE 08 — Détail événement `/evenements/[slug]`

| Section | Contenu |
|---|---|
| En-tête | Visuel, titre, date, type, lieu |
| Description | Programme, intervenantes, informations pratiques |
| CTA | "S'inscrire" → lien externe ou lien membres |
| Badge | "Membres uniquement" si applicable |

**États particuliers** :

| État | Affichage |
|---|---|
| Événement annulé | Bannière "Cet événement a été annulé" — CTA masqué |
| Événement passé | CTA remplacé par "Cet événement est terminé" |
| Membres uniquement (non connectée) | CTA verrouillé + bannière invitation |

---

### PAGE 09 — Actualités `/actualites`

| Section | Contenu |
|---|---|
| Filtres | Type (Actualité / Portrait / Ressource / Témoignage), Tags |
| Grille articles | Image, type (badge), titre, auteure, date, extrait |

---

### PAGE 10 — Détail article `/actualites/[slug]`

| Section | Contenu |
|---|---|
| En-tête | Image à la une, titre, type, auteure, date |
| Corps | Texte enrichi |
| Tags | Liste des tags |
| Partage | Copier lien, réseaux sociaux |
| Auteure | Mini profil (si membre BWT) |
| Navigation | Article précédent / suivant |

---

### PAGE 11 — Rejoindre BWT `/rejoindre`

**Objectif** : convaincre et préparer les candidates avant la soumission du dossier.

| Section | Contenu |
|---|---|
| Hero | "Rejoignez BWT" + accroche motivante |
| Qui peut rejoindre | Critères d'éligibilité |
| Ce que BWT apporte | 4 à 6 bénéfices concrets avec icônes |
| Comment ça marche | Stepper visuel (Candidature → Validation → Activation) |
| La charte | Résumé des engagements attendus |
| CTA | "Soumettre ma candidature" → /rejoindre/candidature |

**États particuliers** :

| État | Affichage |
|---|---|
| Visiteure déjà membre et connectée | Redirection automatique vers le tableau de bord |

---

### PAGE 12 — Formulaire de candidature `/rejoindre/candidature`

**Objectif** : collecter les informations nécessaires à l'évaluation de la candidature.

| Section | Contenu |
|---|---|
| Indicateur de progression | Stepper (Étape 1/2 → Étape 2/2) |
| Étape 1 : Informations personnelles | Prénom, Nom, Email, Pays, Ville |
| Étape 2 : Profil professionnel | Domaine, Niveau, Parcours, LinkedIn, Comment connue BWT, Motivation |
| Bas du formulaire | Cases à cocher : CGU + Consentement données |
| Bouton de soumission | "Soumettre ma candidature" |

**États particuliers** :

| État | Affichage |
|---|---|
| Champs invalides | Erreurs inline sous chaque champ |
| Email déjà soumis | "Une candidature est déjà associée à cet email." |
| Envoi en cours | Bouton désactivé + indicateur de chargement |
| Envoi réussi | Redirection vers /rejoindre/confirmation |
| Erreur serveur | Message d'erreur global + invitation à réessayer |

---

### PAGE 13 — Confirmation de candidature `/rejoindre/confirmation`

**Contenu** :
- "Votre candidature a bien été reçue."
- Délai de traitement indicatif.
- Prochaines étapes (stepper).
- Lien retour vers l'accueil.

---

### PAGE 14 — Connexion `/connexion`

| Champ | Type |
|---|---|
| Email | Input email |
| Mot de passe | Input password (affichage optionnel) |
| Rester connectée | Checkbox |
| Mot de passe oublié | Lien |
| Bouton connexion | CTA principal |
| Lien candidature | "Pas encore membre ? Rejoindre BWT" |

**États particuliers** :

| État | Affichage |
|---|---|
| Identifiants incorrects | "Email ou mot de passe incorrect." (message volontairement générique) |
| Compte verrouillé (5 tentatives) | "Compte temporairement verrouillé. Réessayez dans 15 minutes." |
| Compte désactivé | "Ce compte est désactivé. Contactez l'équipe BWT." |
| Connexion réussie | Redirection vers le tableau de bord |

---

### PAGE 15 — Activation du compte `/activation/[token]`

**Composants** :
- Message de bienvenue personnalisé (prénom).
- Champ mot de passe + confirmation.
- Indicateur de force du mot de passe.
- Bouton "Activer mon compte".

**États particuliers** :

| État | Affichage |
|---|---|
| Token valide | Formulaire affiché normalement |
| Token expiré (> 72h) | "Ce lien a expiré. Contactez l'équipe BWT pour en obtenir un nouveau." |
| Token déjà utilisé | "Votre compte est déjà actif. Connectez-vous." |
| Mot de passe trop faible | Erreur inline + règles affichées |
| Activation réussie | Message de bienvenue + redirection tableau de bord (3 secondes) |

---

### PAGE 16 — Tableau de bord membre `/espace-membre/tableau-de-bord`

**Objectif** : point d'entrée personnalisé et actif de l'espace membre.

| Bloc | Contenu | Condition d'affichage |
|---|---|---|
| Message de bienvenue | "Bonjour [Prénom]" | Toujours |
| Alerte profil incomplet | Barre de progression + lien "Compléter mon profil" | Si profil < 60% complet |
| Dernières opportunités | 3 cartes opportunités récentes | Toujours |
| Prochains événements | 1 à 3 cartes | Si événements à venir |
| Nouvelles membres | 3 à 5 cartes membres récentes | Si membres avec profil visible |
| Raccourcis rapides | Modifier profil / Annuaire / Opportunités | Toujours |

**États particuliers** :

| État | Affichage |
|---|---|
| Première connexion | Message de bienvenue étendu + invitation à compléter le profil |
| Aucun événement à venir | Bloc masqué |
| Aucune nouvelle membre | Bloc masqué |

---

### PAGE 17 — Édition du profil `/espace-membre/profil`

**Structure en onglets** :

| Onglet | Contenu |
|---|---|
| Informations de base | Photo, prénom, nom, titre, biographie |
| Localisation | Pays, ville |
| Profil professionnel | Domaines, compétences (tags), niveau, disponibilité |
| Projets | Ajout / modification / suppression (max 5) |
| Liens | LinkedIn, GitHub, Portfolio, Twitter, Autre |

**Actions** :
- Enregistrer chaque onglet indépendamment.
- Accéder à "Aperçu public".
- Accéder aux paramètres de confidentialité.

**États particuliers** :

| État | Affichage |
|---|---|
| Modifications non enregistrées | Alerte avant navigation |
| Enregistrement réussi | Toast "Profil mis à jour" |
| Erreur d'enregistrement | Message d'erreur + invitation à réessayer |
| Image trop lourde ou format invalide | Erreur inline |

---

### PAGE 18 — Confidentialité du profil `/espace-membre/profil/confidentialite`

**Objectif** : contrôle clair et complet sur la visibilité des données.

| Section | Type de contrôle |
|---|---|
| Visibilité générale | Toggle : Profil public / Profil membres uniquement |
| Champs visibles publiquement | Toggles individuels (nom, ville, email, disponibilité) |
| Formulaire de contact | Toggle : Autoriser / Bloquer |
| Mise en avant page d'accueil | Toggle : Autoriser / Bloquer |

**États particuliers** :

| État | Affichage |
|---|---|
| Email visible publiquement activé | Avertissement : "Votre email sera visible publiquement." |
| Enregistrement réussi | Toast de confirmation |

---

### PAGE 19 — Annuaire membres (espace connecté) `/espace-membre/membres`

**Différences avec l'annuaire public** :
- Toutes les membres actives apparaissent, même sans profil public.
- Les membres sans profil public : prénom, domaine, pays uniquement.
- Filtre supplémentaire : "Disponible pour des opportunités".
- Bouton "Contacter" sur les cartes (si activé par la cible).

---

### PAGE 20 — Tableau de bord admin `/admin/`

| Bloc | Contenu |
|---|---|
| Candidatures en attente | Compteur + accès direct (priorité visuelle) |
| Membres actives | Compteur total |
| Nouvelles membres (30j) | Compteur |
| Opportunités actives | Compteur |
| Opportunités expirant bientôt | Liste (7 jours) |
| Événements à venir | Liste courte |
| Articles en brouillon | Liste courte |

---

### PAGE 21 — Liste des candidatures `/admin/candidatures`

| Section | Contenu |
|---|---|
| Filtres | Statut, Domaine, Pays, Date de soumission |
| Tableau | Date, Prénom/Nom, Domaine, Pays, Statut, Actions rapides |
| Actions rapides | Valider / Rejeter directement depuis la liste |

---

### PAGE 22 — Détail candidature `/admin/candidatures/[id]`

| Section | Contenu |
|---|---|
| Données soumises | Toutes les informations du formulaire |
| Notes internes | Zone de texte + historique |
| Historique | Actions passées sur ce dossier |
| Actions | Valider / Rejeter / Mettre en attente |
| Email de refus | Champ optionnel pré-rempli + aperçu avant envoi |

**États particuliers** :

| État | Affichage |
|---|---|
| Candidature déjà traitée | Statut affiché, actions désactivées sauf "Rouvrir" (super-admin) |
| Invitation déjà envoyée | Date d'envoi + bouton "Renvoyer l'invitation" |

---

### PAGE 23 — Création/édition d'une opportunité `/admin/opportunites/nouvelle`

| Champ | Type |
|---|---|
| Titre | Input texte |
| Type | Sélecteur (Emploi, Stage, Formation, etc.) |
| Organisation | Input texte |
| Description | Éditeur de texte enrichi |
| Pays / Région | Input texte + option "Remote" |
| Date limite | Date picker (obligatoire) |
| Lien externe | Input URL |
| Tags | Input avec suggestions |
| Visibilité | Toggle : Publique / Membres uniquement |
| Mise en avant | Toggle |

**Actions** : Enregistrer en brouillon / Publier / Aperçu.

**États particuliers** :

| État | Affichage |
|---|---|
| Date limite passée à la création | Avertissement visible |
| Lien externe invalide | Erreur inline |
| Publication réussie | Toast + redirection liste |

---

## 4. Parcours utilisateurs

### PARCOURS 1 — Découvrir BWT

**Persona** : visiteuse anonyme, première visite.

```
[Accueil]
  Lecture hero + chiffres clés + piliers
  → Membres en vedette → clic → [Profil public]
      Lecture du profil → Retour
  → "Découvrir la communauté" → [Annuaire public]
      Filtrage par domaine
      → Clic membre → [Profil public]
  → [À propos] → Lecture mission + équipe
  → [Opportunités] → Lecture des offres
  → [Rejoindre BWT] → Conversion
```

**Point critique** : annuaire vide = pire scénario. Prépopuler avant le lancement public.

---

### PARCOURS 2 — Demander à rejoindre la communauté

```
[Rejoindre BWT]
  Lecture critères + bénéfices + étapes
  → "Soumettre ma candidature" → [Formulaire candidature]
      Étape 1 : infos personnelles → Suivant
      Étape 2 : profil professionnel + CGU → Soumettre
      [Envoi en cours]
  → [Confirmation]
      Email accusé de réception reçu
  → Attente (admin notifiée)
```

---

### PARCOURS 3 — Créer un compte et se connecter

**Sous-parcours A — Activation après validation**

```
Email d'invitation
  → Lien → [Activation /activation/[token]]
      Création mot de passe → Activation
  → Message de bienvenue
  → [Tableau de bord membre]
```

**Sous-parcours B — Connexion récurrente**

```
[Connexion]
  Email + mot de passe → [Tableau de bord]
  
  Mot de passe oublié :
  → [Mot de passe oublié] → Email → Lien
  → [Réinitialisation] → Nouveau mot de passe
  → [Connexion]
```

---

### PARCOURS 4 — Compléter son profil

```
[Tableau de bord]
  Bannière "Profil incomplet"
  → "Compléter mon profil" → [Édition profil]
      Onglet par onglet : base → localisation → pro → projets → liens
      → Enregistrer à chaque étape
  → "Aperçu public" → Prévisualisation
  → Profil > 60% → Bannière disparaît
```

---

### PARCOURS 5 — Rendre son profil visible ou privé

```
[Paramètres → Confidentialité]

  Scénario A : Rendre public
    Toggle "Profil public" → Activé
    Vérification des champs visibles
    → Enregistrer → Toast "Profil public"
    → Vérifiable via "Aperçu public"

  Scénario B : Rendre privé
    Toggle "Profil public" → Désactivé
    → Alerte de confirmation
    → Enregistrer → Toast "Profil privé"
    → URL publique → "Profil non disponible"
```

---

### PARCOURS 6 — Consulter une opportunité

**Visiteuse anonyme**

```
[Opportunités] → Filtrage → Clic → [Détail opportunité]
  → "Postuler" → Lien externe (nouvel onglet)
  
  Si "Membres uniquement" :
  → Contenu masqué + bannière → "Rejoindre BWT"
```

**Membre connectée**

```
[Tableau de bord] → Clic opportunité → [Détail]
  → Sauvegarde
  → Postuler → Lien externe
  → [Mes opportunités sauvegardées] → Retrouver plus tard
```

---

### PARCOURS 7 — Participer à un événement

```
[Événements] → "À venir" → Clic → [Détail événement]
  
  Événement public :
  → "S'inscrire" → Lien externe

  Événement membres uniquement :
  → Connectée : CTA actif → Lien externe
  → Non connectée : CTA verrouillé + invitation

  Événement annulé :
  → Bannière annulation visible — CTA masqué
```

---

### PARCOURS 8 — Publier et gérer du contenu (admin)

**A — Publier une opportunité**

```
[Admin → Opportunités] → "Créer une opportunité"
  → Formulaire : titre, type, description, date limite, lien, tags, visibilité
  → Aperçu → Publier
  → Toast "Publiée" → Redirection liste
  → Membres abonnées aux alertes notifiées
```

**B — Traiter une candidature**

```
[Admin → Tableau de bord] → "Candidatures en attente"
  → [Liste] → Clic → [Détail candidature]
      Lecture + note interne (optionnel)
      
  Valider :
    → Confirmation → Email d'invitation envoyé → Statut "Validée"
    
  Rejeter :
    → Modal → Message de refus (optionnel) → Email envoyé → Statut "Rejetée"
```

**C — Publier un article**

```
[Admin → Actualités] → "Créer un article"
  → Titre, type, image, corps (éditeur riche), tags, auteure
  → Si portrait : case "Consentement obtenu"
  → Enregistrer en brouillon → Relecture
  → Publier → Article visible publiquement
```

---

## 5. États particuliers — synthèse globale

| État | Comportement UX |
|---|---|
| **Chargement** | Skeleton loaders sur toutes les listes et grilles — jamais de spinner seul sur page vide |
| **Absence de données** | Message contextuel positif + suggestion d'action (modifier filtres, rejoindre BWT, revenir plus tard) |
| **Erreur serveur (5xx)** | Page d'erreur dédiée, message humain, bouton "Réessayer", lien vers l'accueil |
| **Page introuvable (404)** | Page dédiée, message, lien vers l'accueil et l'annuaire |
| **Accès refusé (403)** | Message adapté au contexte : "Connectez-vous" / "Rejoignez BWT" / "Droits insuffisants" |
| **Succès d'une action** | Toast discret (coin supérieur droit, disparaît après 4 secondes) — pas de rechargement complet |
| **Formulaire invalide** | Erreurs inline sous chaque champ, validation en temps réel sur les champs critiques |
| **Session expirée** | Redirection vers `/connexion` avec message + mémorisation de la page d'origine pour redirection post-connexion |

---

## 6. Synthèse

| Espace | Pages | Pages dynamiques |
|---|:---:|:---:|
| Public | 18 (dont pages légales) | 4 (`/membres/[slug]`, `/opportunites/[slug]`, `/evenements/[slug]`, `/actualites/[slug]`) |
| Membre | 10 vues | 0 (réutilise les pages dynamiques publiques) |
| Administration | 15 vues | 3 (`/admin/candidatures/[id]`, `/admin/membres/[id]`, formulaires de modification) |
| **Total** | **43 pages/vues** | **7 routes dynamiques** |

---

*Document rédigé dans le cadre de la conception de la plateforme officielle de Beninese Women In Tech (BWT).*  
*Ce document constitue la référence UX pour toutes les décisions de conception et de développement.*
