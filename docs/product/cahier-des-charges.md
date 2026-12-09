# Cahier des charges fonctionnel — Plateforme BWT
## Beninese Women In Tech

**Version** : 1.0  
**Date** : Décembre 2026  
**Statut** : Document de référence produit  

---

## Table des matières

1. [Présentation du projet](#1-présentation-du-projet)
2. [Utilisateurs et rôles](#2-utilisateurs-et-rôles)
3. [Règles d'inscription, de connexion et d'adhésion](#3-règles-dinscription-de-connexion-et-dadhésion)
4. [Espace public](#4-espace-public)
5. [Espace membre](#5-espace-membre)
6. [Espace administration](#6-espace-administration)
7. [Interactions entre utilisateurs](#7-interactions-entre-utilisateurs)
8. [Confidentialité et visibilité des données](#8-confidentialité-et-visibilité-des-données)
9. [Parcours utilisateurs principaux](#9-parcours-utilisateurs-principaux)
10. [Notifications](#10-notifications)
11. [Roadmap fonctionnelle](#11-roadmap-fonctionnelle)

---

## 1. Présentation du projet

### 1.1 Contexte et vision

Beninese Women In Tech (BWT) est une communauté qui vise à rendre les femmes béninoises évoluant dans le secteur technologique plus visibles, à favoriser leur mise en réseau et à leur donner accès à des opportunités.

La plateforme BWT est le point d'ancrage numérique officiel de cette communauté. Elle n'est pas un simple site vitrine, mais un espace communautaire vivant, structuré autour de trois piliers fondateurs :

- **Visibilité** : mettre en lumière les femmes béninoises dans la tech, leurs parcours, leurs compétences et leurs réalisations.
- **Réseau** : favoriser les connexions, les échanges, l'entraide et les collaborations.
- **Opportunités** : faciliter l'accès aux formations, événements, programmes, concours, emplois, stages et autres opportunités.

### 1.2 Objectifs de la plateforme

| Objectif | Description |
|---|---|
| Présenter BWT | Offrir une vitrine institutionnelle crédible et professionnelle |
| Valoriser les membres | Donner à chaque membre un profil public personnalisable |
| Centraliser les opportunités | Être le point de référence pour les offres pertinentes |
| Faciliter le réseau | Permettre aux membres de se trouver et de se connecter |
| Alléger la charge admin | Automatiser les processus répétitifs de gestion communautaire |
| Convaincre les partenaires | Démontrer la taille et la qualité de la communauté |

### 1.3 Principes directeurs

- **Consentement explicite** : aucune donnée personnelle n'est rendue publique sans accord de la membre concernée.
- **Simplicité d'usage** : la plateforme doit être utilisable sans formation préalable, y compris par l'équipe admin.
- **Évolutivité** : l'architecture et les fonctionnalités sont pensées pour grandir progressivement.
- **Accessibilité** : l'interface doit fonctionner sur mobile et sur des connexions de qualité variable.
- **Sobriété fonctionnelle** : mieux vaut moins de fonctionnalités bien exécutées que beaucoup de fonctionnalités incomplètes.

---

## 2. Utilisateurs et rôles

### 2.1 Cartographie des utilisateurs

#### Visiteuse anonyme

**Description** : toute personne accédant à la plateforme sans être connectée. Peut être une future membre, un recruteur, un partenaire, un journaliste, ou toute personne curieuse.

**Besoins principaux** :
- Comprendre ce qu'est BWT et ce qu'elle propose.
- Découvrir les membres et leurs profils publics.
- Consulter les opportunités et les événements.
- Trouver comment rejoindre la communauté.

**Accès** : espace public uniquement.

---

#### Candidate

**Description** : personne ayant soumis une candidature pour rejoindre BWT, en attente de validation par l'équipe.

**Besoins principaux** :
- Soumettre sa candidature de manière simple et claire.
- Être informée de l'avancement de sa demande.
- Pouvoir compléter ou corriger sa candidature si nécessaire.

**Accès** : espace public + page de suivi de candidature.

---

#### Membre active

**Description** : personne dont la candidature a été validée et dont le compte est activé. Inclut étudiantes, professionnelles, développeuses, designers, entrepreneures, freelances et passionnées de technologie.

**Besoins principaux** :
- Gérer son profil et contrôler sa visibilité.
- Accéder à l'annuaire complet des membres.
- Consulter et filtrer les opportunités.
- Participer aux événements.
- Se connecter avec d'autres membres.

**Accès** : espace public + espace membre.

---

#### Administratrice

**Description** : membre de l'équipe interne BWT disposant de droits de gestion étendus. Peut être une super-administratrice (accès total) ou une modératrice (accès partiel selon configuration).

**Besoins principaux** :
- Valider ou rejeter les candidatures.
- Gérer les membres, les contenus, les opportunités et les événements.
- Suivre l'activité de la communauté.
- Gérer les partenaires et les rôles.

**Accès** : espace public + espace membre + espace administration.

---

### 2.2 Matrice des droits et permissions

| Action | Visiteuse anonyme | Candidate | Membre active | Modératrice | Super-admin |
|---|:---:|:---:|:---:|:---:|:---:|
| Consulter l'espace public | ✓ | ✓ | ✓ | ✓ | ✓ |
| Consulter les profils publics des membres | ✓ | ✓ | ✓ | ✓ | ✓ |
| Consulter les opportunités publiques | ✓ | ✓ | ✓ | ✓ | ✓ |
| Soumettre une candidature | ✓ | — | — | — | — |
| Accéder à l'espace membre | — | — | ✓ | ✓ | ✓ |
| Modifier son propre profil | — | — | ✓ | ✓ | ✓ |
| Accéder à l'annuaire complet | — | — | ✓ | ✓ | ✓ |
| Contacter une membre via la plateforme | — | — | ✓ | ✓ | ✓ |
| Accéder à l'espace administration | — | — | — | ✓ | ✓ |
| Valider / rejeter des candidatures | — | — | — | ✓ | ✓ |
| Publier des opportunités | — | — | — | ✓ | ✓ |
| Publier des événements | — | — | — | ✓ | ✓ |
| Gérer les membres | — | — | — | ✓ | ✓ |
| Gérer les rôles et permissions | — | — | — | — | ✓ |
| Accéder aux paramètres système | — | — | — | — | ✓ |

---

## 3. Règles d'inscription, de connexion et d'adhésion

### 3.1 Parcours de candidature

**Objectif** : permettre à toute femme intéressée de rejoindre BWT de manière simple et ordonnée, tout en permettant à l'équipe de maintenir la qualité et la cohérence de la communauté.

**Utilisatrice concernée** : visiteuse anonyme souhaitant devenir membre.

**Fonctionnement** :

La candidature se fait en deux étapes distinctes :

**Étape 1 — Formulaire de candidature**

La candidate remplit un formulaire accessible depuis la page "Rejoindre BWT". Elle n'a pas encore de compte sur la plateforme à ce stade.

**Données collectées** :

| Champ | Type | Obligatoire | Visibilité future |
|---|---|:---:|---|
| Prénom | Texte | Oui | Profil public (si consentement) |
| Nom | Texte | Oui | Profil public (si consentement) |
| Adresse email | Email | Oui | Jamais publique |
| Pays de résidence | Liste | Oui | Profil public (si consentement) |
| Ville | Texte | Non | Profil public (si consentement) |
| Domaine d'activité principal | Liste + Autre | Oui | Profil public |
| Niveau d'études ou d'expérience | Liste | Oui | Privé (admin uniquement) |
| Description courte de son parcours | Textarea | Oui | Base du profil public |
| Lien LinkedIn ou profil professionnel | URL | Non | Profil public |
| Comment a-t-elle connu BWT ? | Liste + Texte | Non | Privé (admin uniquement) |
| Motivation à rejoindre BWT | Textarea | Oui | Privé (admin uniquement) |
| Accord avec les conditions d'utilisation | Checkbox | Oui | — |
| Consentement au traitement des données | Checkbox | Oui | — |

**Étape 2 — Confirmation de réception**

Après soumission, la candidate reçoit un email de confirmation accusant réception de sa candidature, avec le délai de traitement indicatif communiqué par l'équipe BWT.

**Règles** :
- Une seule candidature active par adresse email.
- Si une candidature existe déjà pour cet email, un message l'en informe sans révéler le statut détaillé.
- Le formulaire doit être accessible sur mobile.
- Les champs obligatoires sont clairement indiqués.

---

### 3.2 Validation et activation du compte

**Objectif** : permettre à l'équipe BWT de valider les candidatures et d'activer les comptes des nouvelles membres.

**Utilisatrice concernée** : administratrice + candidate.

**Fonctionnement** :

**Côté admin** :
- L'administratrice consulte la liste des candidatures en attente dans l'espace administration.
- Elle peut consulter le détail de chaque candidature.
- Elle dispose de trois actions : **Valider**, **Rejeter**, ou **Mettre en attente** (pour demander plus d'informations).
- En cas de rejet, elle peut (optionnellement) saisir un motif interne non transmis à la candidate.
- En cas de validation, le système crée automatiquement un compte membre et envoie un email d'invitation à la candidate.

**Côté candidate** :
- L'email d'invitation contient un lien unique et temporaire (valable 72 heures) pour finaliser la création de son compte.
- Sur cette page, elle choisit son mot de passe et peut compléter son profil.
- Passé le délai, le lien expire et elle doit contacter l'équipe pour en obtenir un nouveau.

**Règles de sécurité** :
- Le lien d'activation est à usage unique.
- Le mot de passe doit comporter au minimum 8 caractères, avec au moins une majuscule, une minuscule et un chiffre.
- Le compte n'est actif qu'après finalisation de cette étape.

---

### 3.3 Connexion et sécurité

**Objectif** : permettre aux membres et aux administratrices de se connecter de manière sécurisée.

**Utilisatrices concernées** : membre active, administratrice.

**Fonctionnement** :
- Connexion par email + mot de passe.
- Option "Rester connectée" sur l'appareil (session persistante, durée configurable).
- Lien "Mot de passe oublié" envoyant un email de réinitialisation avec lien temporaire (valable 1 heure).
- Après 5 tentatives de connexion échouées consécutives, le compte est temporairement verrouillé pendant 15 minutes.

**Règles de sécurité** :
- Les mots de passe sont stockés sous forme hachée (jamais en clair).
- Les sessions expirent automatiquement après 30 jours d'inactivité.
- Toutes les communications sont chiffrées (HTTPS obligatoire).
- Les administratrices peuvent forcer la déconnexion d'un compte depuis l'espace admin.

---

### 3.4 Gestion du compte

**Objectif** : permettre à chaque membre de gérer ses informations de compte de manière autonome.

**Utilisatrice concernée** : membre active.

**Actions disponibles** :
- Modifier son adresse email (avec confirmation par email de l'ancienne adresse).
- Modifier son mot de passe (avec confirmation du mot de passe actuel).
- Gérer ses préférences de notifications.
- Gérer ses paramètres de confidentialité et de visibilité du profil.
- Désactiver son compte (le compte devient inactif, les données sont conservées selon la politique de rétention).
- Demander la suppression de ses données (droit à l'effacement — traitement manuel par l'admin dans un délai de 30 jours).

---

## 4. Espace public

L'espace public est accessible à toutes sans inscription ni connexion. Il constitue la vitrine de BWT et le point d'entrée de toutes les visiteuses.

---

### 4.1 Page d'accueil

**Objectif** : donner une première impression forte de BWT, communiquer l'essentiel en quelques secondes et orienter chaque type de visiteuse vers ce qui la concerne.

**Utilisatrice concernée** : visiteuse anonyme.

**Contenu et sections** :

| Section | Contenu | Actions disponibles |
|---|---|---|
| Hero | Accroche principale, tagline BWT, visuel fort | Bouton "Rejoindre BWT", Bouton "Découvrir la communauté" |
| Chiffres clés | Nombre de membres, pays représentés, événements organisés | — |
| Les 3 piliers | Visibilité, Réseau, Opportunités — présentation courte | Lien vers chaque section |
| Membres en vedette | 3 à 6 profils membres mis en avant (avec consentement) | Lien vers l'annuaire complet |
| Dernières opportunités | 3 opportunités récentes | Lien vers la liste complète |
| Prochain événement | Mise en avant de l'événement BWT à venir | Lien vers la page événement |
| Partenaires | Logos des partenaires | — |
| Appel à l'action | Invitation à rejoindre BWT | Bouton "Soumettre ma candidature" |

**Règles** :
- Les membres mises en avant sur la page d'accueil doivent avoir explicitement consenti à cette mise en avant (paramètre dans le profil).
- Les chiffres clés sont mis à jour automatiquement depuis la base de données.
- La page d'accueil doit être optimisée pour le référencement (SEO).

---

### 4.2 À propos / Mission / Équipe

**Objectif** : présenter BWT de manière institutionnelle, établir la crédibilité de la communauté et humaniser l'équipe.

**Utilisatrice concernée** : visiteuse anonyme.

**Sections** :

| Section | Contenu |
|---|---|
| Notre histoire | Genèse de BWT, contexte, pourquoi BWT existe |
| Mission et vision | Les trois piliers développés, les valeurs |
| L'équipe | Portraits des membres de l'équipe BWT avec nom, rôle, photo et lien professionnel (optionnel) |
| Nos engagements | Ce que BWT promet à ses membres et à l'écosystème |

**Données nécessaires** : contenu éditorial géré depuis l'espace administration. Profils d'équipe avec photo, prénom, nom, rôle, description courte, lien professionnel (optionnel).

**Règles** :
- Les profils des membres de l'équipe sont gérés uniquement par les super-administratrices.
- Les membres de l'équipe doivent avoir consenti à l'affichage public de leurs informations.

---

### 4.3 Annuaire public des membres

**Objectif** : mettre en lumière les femmes de la communauté BWT et permettre à toute visiteuse de découvrir la diversité et la richesse des profils.

**Utilisatrice concernée** : visiteuse anonyme, candidate, membre active.

**Fonctionnement** :
- Liste de toutes les membres ayant choisi de rendre leur profil public (paramètre de confidentialité dans le compte).
- Chaque entrée de l'annuaire affiche : photo de profil (si fournie et consentie), prénom, nom (si consenti), domaine d'activité, ville/pays (si consenti), titre professionnel (si renseigné).
- Lien vers le profil public complet de chaque membre.

**Filtres disponibles** :

| Filtre | Type | Valeurs |
|---|---|---|
| Domaine d'activité | Multi-sélection | Développement, Design, Data, Cybersécurité, Product, Marketing digital, IA, Entrepreneuriat, etc. |
| Pays / Ville | Sélection | Liste des pays représentés |
| Recherche textuelle | Champ libre | Nom, compétences, titre |

**Règles de confidentialité** :
- Seules les membres ayant activé la visibilité publique de leur profil apparaissent dans l'annuaire public.
- Par défaut à l'inscription, le profil est visible dans l'annuaire membres (espace connecté) mais **pas** dans l'annuaire public.
- La membre choisit explicitement de rendre son profil public.
- Les membres peuvent apparaître dans l'annuaire avec seulement leur prénom si elles préfèrent ne pas afficher leur nom complet.

---

### 4.4 Profil public d'une membre

**Objectif** : offrir à chaque membre une page personnelle professionnelle et contrôlée, utilisable comme carte de visite numérique.

**Utilisatrice concernée** : visiteuse anonyme (consultation), membre active (gestion).

**Contenu affiché** (uniquement ce que la membre a choisi de rendre public) :

| Champ | Visibilité par défaut | Contrôlée par la membre |
|---|:---:|:---:|
| Photo de profil | Oui | Oui |
| Prénom | Oui | Non (toujours visible si profil public) |
| Nom | Oui | Oui |
| Titre professionnel | Oui | Oui |
| Domaine(s) d'activité | Oui | Oui |
| Pays / Ville | Oui | Oui |
| Biographie courte | Oui | Oui |
| Compétences | Oui | Oui |
| Projets / Réalisations | Oui | Oui |
| Liens professionnels (LinkedIn, GitHub, Portfolio, etc.) | Oui | Oui |
| Adresse email | **Non** | Oui (choix explicite) |
| Numéro de téléphone | **Jamais public** | — |
| Date d'inscription BWT | Non | Non |

**Actions disponibles depuis un profil public** :
- Partager le profil (URL publique propre et copiable).
- Contacter la membre via un formulaire de contact anonymisé (si elle a activé cette option) — l'email de la membre n'est jamais révélé directement.

**Règles** :
- L'URL publique d'un profil est de la forme `/membres/[identifiant-unique]`, jamais basée sur l'email.
- Si une membre désactive son profil public, sa page renvoie une erreur 404 ou une page "Profil non disponible".

---

### 4.5 Opportunités publiques

**Objectif** : centraliser les opportunités pertinentes pour les femmes dans la tech et attirer les visiteuses vers la communauté.

**Utilisatrice concernée** : visiteuse anonyme, candidate, membre active.

**Types d'opportunités** :

| Type | Description |
|---|---|
| Emploi | Offres d'emploi dans la tech |
| Stage | Stages et alternances |
| Formation | Programmes de formation, bootcamps, certifications |
| Bourse / Programme | Fellowships, bourses, programmes d'accompagnement |
| Concours / Hackathon | Compétitions et défis tech |
| Appel à candidatures | Opportunités de participation à des projets ou initiatives |
| Autre | Toute opportunité ne rentrant pas dans les catégories ci-dessus |

**Données d'une opportunité** :

| Champ | Description |
|---|---|
| Titre | Intitulé de l'opportunité |
| Type | Catégorie (voir tableau ci-dessus) |
| Organisation | Entreprise ou organisation proposant l'opportunité |
| Description | Détail de l'opportunité |
| Pays / Région | Lieu ou mention "Remote" / "International" |
| Date limite de candidature | Date d'expiration (obligatoire) |
| Lien externe | URL vers la source officielle |
| Tags | Mots-clés libres (ex. : "Data", "No-code", "Francophone") |
| Date de publication | Automatique |
| Mise en avant | Booléen géré par l'admin |

**Filtres disponibles** :

| Filtre | Type |
|---|---|
| Type d'opportunité | Multi-sélection |
| Domaine / Tags | Multi-sélection |
| Pays / Région | Sélection |
| Opportunités encore actives | Filtre automatique (expire après la date limite) |

**Règles** :
- Les opportunités expirées (date limite dépassée) ne sont plus affichées dans la liste principale mais restent accessibles via un filtre "Archives".
- L'accès aux détails d'une opportunité est public — aucune inscription requise pour consulter une offre.
- Les opportunités peuvent être partagées via leur URL directe.

---

### 4.6 Événements

**Objectif** : présenter les événements organisés ou relayés par BWT et permettre aux visiteuses de s'y inscrire ou d'en prendre connaissance.

**Utilisatrice concernée** : visiteuse anonyme, candidate, membre active.

**Données d'un événement** :

| Champ | Description |
|---|---|
| Titre | Nom de l'événement |
| Type | En ligne / Présentiel / Hybride |
| Description | Détail de l'événement, programme |
| Date et heure | Date de début et de fin |
| Lieu | Adresse physique ou lien de connexion (selon le type) |
| Inscription | Lien externe ou formulaire intégré |
| Image de couverture | Visuel de l'événement |
| Organisateur | BWT ou organisation partenaire |
| Statut | À venir / En cours / Passé |

**Affichage** :
- Vue liste avec distinction "À venir" / "Passés".
- Vue détail de chaque événement.
- Les événements passés sont conservés et archivés (mémoire communautaire).

**Règles** :
- L'inscription à un événement peut renvoyer vers un outil externe (Google Forms, Eventbrite, etc.) — pas de système d'inscription intégré en V1.
- Les événements réservés aux membres sont clairement marqués et le lien d'inscription n'est accessible qu'aux membres connectées.

---

### 4.7 Actualités

**Objectif** : partager les nouvelles de BWT, mettre en lumière des membres (portraits), publier des ressources et des témoignages.

**Utilisatrice concernée** : visiteuse anonyme, membre active.

**Types de contenu** :

| Type | Description |
|---|---|
| Actualité BWT | Annonces, bilan d'événements, nouveautés |
| Portrait | Mise en lumière d'une membre (avec son consentement) |
| Ressource | Article, guide, tutoriel |
| Témoignage | Retour d'expérience d'une membre |

**Données d'un article** :

| Champ | Description |
|---|---|
| Titre | Titre de l'article |
| Type | Catégorie |
| Contenu | Corps de l'article (texte enrichi) |
| Image à la une | Visuel principal |
| Auteure | Membre de l'équipe ou membre BWT (avec consentement) |
| Date de publication | Date de publication |
| Tags | Mots-clés |
| Statut | Brouillon / Publié |

**Règles** :
- En V1, seules les administratrices peuvent publier des articles.
- Si un portrait implique une membre, celle-ci doit avoir donné son consentement explicite avant publication.
- Les articles peuvent être partagés via leur URL directe.

---

### 4.8 Partenaires

**Objectif** : mettre en valeur les partenaires de BWT, renforcer la crédibilité institutionnelle et entretenir les relations partenariales.

**Utilisatrice concernée** : visiteuse anonyme.

**Données d'un partenaire** :

| Champ | Description |
|---|---|
| Nom | Nom de l'organisation partenaire |
| Logo | Image du logo |
| Description courte | En quoi consiste le partenariat |
| Lien externe | Site web du partenaire |
| Type | Partenaire institutionnel / Sponsor / Partenaire technique / Partenaire média |
| Ordre d'affichage | Priorité de mise en avant |
| Statut | Actif / Inactif |

**Règles** :
- Les partenaires inactifs ne sont pas affichés publiquement.
- L'affichage peut être organisé par niveaux (par exemple : partenaires principaux en priorité).

---

### 4.9 Page "Rejoindre BWT"

**Objectif** : présenter le processus d'adhésion de manière claire et motivante, et guider les candidates vers le formulaire de candidature.

**Utilisatrice concernée** : visiteuse anonyme.

**Contenu** :
- Qui peut rejoindre BWT (critères d'éligibilité).
- Ce que BWT apporte à ses membres (bénéfices concrets).
- Comment fonctionne le processus de candidature (étapes visuelles).
- Ce que les membres s'engagent à respecter (charte communautaire résumée).
- Bouton d'accès au formulaire de candidature.

**Règles** :
- Cette page ne doit pas être derrière une authentification.
- Si une candidate est déjà connectée (membre existante), elle est redirigée vers son tableau de bord.

---

### 4.10 Contact

**Objectif** : permettre à toute personne d'envoyer un message à l'équipe BWT sans exposer l'adresse email de l'équipe.

**Utilisatrice concernée** : visiteuse anonyme, partenaire, recruteur.

**Formulaire de contact** :

| Champ | Obligatoire |
|---|:---:|
| Prénom et nom | Oui |
| Adresse email | Oui |
| Objet | Oui (liste : Partenariat / Opportunité à soumettre / Question / Autre) |
| Message | Oui |
| Consentement au traitement des données | Oui |

**Règles** :
- Protection anti-spam (CAPTCHA ou équivalent).
- L'email de l'équipe BWT n'est jamais affiché publiquement.
- Un accusé de réception automatique est envoyé à l'expéditrice.

---

## 5. Espace membre

L'espace membre est accessible uniquement aux membres dont le compte est actif et validé. Il s'ouvre après connexion.

---

### 5.1 Tableau de bord

**Objectif** : offrir à chaque membre un point d'entrée personnalisé donnant accès rapidement aux informations les plus pertinentes pour elle.

**Utilisatrice concernée** : membre active.

**Contenu du tableau de bord** :

| Section | Contenu |
|---|---|
| Message de bienvenue | Prénom de la membre, indication si le profil est complet |
| Statut du profil | Indicateur de complétion du profil avec lien pour compléter |
| Dernières opportunités | 3 à 5 opportunités récentes |
| Prochains événements | 1 à 3 événements BWT à venir |
| Nouvelles membres | Membres récemment rejointes (si profil public activé) |
| Raccourcis | Modifier mon profil, Voir l'annuaire, Consulter les opportunités |

**Règles** :
- Le tableau de bord ne contient aucune donnée personnelle d'autres membres sans leur consentement.
- Si le profil est incomplet (moins de 60 % des champs renseignés), une bannière incite la membre à le compléter.

---

### 5.2 Gestion du profil

**Objectif** : permettre à chaque membre de construire et de maintenir son profil professionnel à son rythme et selon ses préférences.

**Utilisatrice concernée** : membre active.

**Sections du profil** :

#### Informations de base

| Champ | Obligatoire | Description |
|---|:---:|---|
| Prénom | Oui | Toujours visible dans l'espace membres |
| Nom | Oui | Visible selon paramètre de confidentialité |
| Photo de profil | Non | Image carrée, recadrage possible |
| Titre professionnel | Non | Ex. : "Développeuse Full Stack", "Étudiante en IA" |
| Biographie courte | Non | Texte libre, max 500 caractères |

#### Localisation

| Champ | Obligatoire | Description |
|---|:---:|---|
| Pays de résidence | Oui | Liste de pays |
| Ville | Non | Texte libre |

#### Profil professionnel

| Champ | Obligatoire | Description |
|---|:---:|---|
| Domaine(s) d'activité | Oui | Multi-sélection dans une liste prédéfinie |
| Compétences | Non | Tags libres (ex. : Python, Figma, SEO) |
| Niveau d'expérience | Non | Étudiante / Débutante / Intermédiaire / Experte |
| Disponibilité | Non | Ouverte aux opportunités (oui/non) |

#### Projets et réalisations

| Champ | Description |
|---|---|
| Titre du projet | Nom du projet |
| Description | Courte description |
| Lien | URL vers le projet |
| Image | Capture ou illustration (optionnel) |

Jusqu'à 5 projets en V1.

#### Liens professionnels

| Lien | Description |
|---|---|
| LinkedIn | URL du profil LinkedIn |
| GitHub | URL du profil GitHub |
| Portfolio | URL personnelle |
| Twitter / X | URL du compte |
| Autre | URL libre avec libellé personnalisé |

#### Paramètres de visibilité du profil

| Paramètre | Par défaut | Description |
|---|---|---|
| Profil visible dans l'annuaire membres | Activé | Visible aux membres connectées |
| Profil visible publiquement | Désactivé | Visible à toutes sans connexion |
| Afficher mon nom complet | Activé | Si désactivé, seul le prénom est affiché |
| Afficher ma ville | Activé | Ville visible sur le profil |
| Afficher mon email | Désactivé | Email visible sur le profil public |
| Afficher ma disponibilité | Activé | Mention "Ouverte aux opportunités" |
| Autoriser le formulaire de contact | Activé | Permet d'être contactée via la plateforme |
| Mise en avant sur la page d'accueil | Désactivé | Autoriser BWT à mettre en avant ce profil |

**Actions disponibles** :
- Enregistrer les modifications.
- Prévisualiser le profil public avant publication.
- Réinitialiser les paramètres de visibilité aux valeurs par défaut.

---

### 5.3 Annuaire complet des membres

**Objectif** : permettre aux membres connectées d'accéder à l'ensemble de la communauté, y compris les membres n'ayant pas activé leur profil public.

**Utilisatrice concernée** : membre active.

**Différences avec l'annuaire public** :
- Toutes les membres actives apparaissent, même celles sans profil public.
- Les membres sans profil public apparaissent avec leur prénom, domaine et pays uniquement.
- Les informations affichées restent celles que chaque membre a choisi de partager.

**Filtres disponibles** : identiques à l'annuaire public, avec un filtre supplémentaire "Disponible pour des opportunités".

**Actions disponibles** :
- Consulter le profil d'une membre.
- Contacter une membre via le formulaire de contact intégré (si elle l'a activé).

**Règles** :
- L'annuaire membres n'est jamais accessible sans connexion, même partiellement.
- Les coordonnées personnelles (email, téléphone) ne sont jamais affichées directement dans l'annuaire, même pour les membres connectées.

---

### 5.4 Opportunités (vue membre)

**Objectif** : offrir aux membres un accès enrichi aux opportunités, avec des fonctionnalités supplémentaires par rapport à la vue publique.

**Utilisatrice concernée** : membre active.

**Fonctionnalités supplémentaires par rapport à la vue publique** :

| Fonctionnalité | Description |
|---|---|
| Opportunités réservées aux membres | Certaines opportunités ne sont visibles qu'aux membres connectées |
| Sauvegarde d'opportunités | Possibilité de sauvegarder une opportunité pour y revenir |
| Alerte email | Option pour recevoir les nouvelles opportunités par email (selon préférences) |

---

### 5.5 Événements (vue membre)

**Objectif** : permettre aux membres d'accéder aux événements réservés aux membres et de gérer leur participation.

**Utilisatrice concernée** : membre active.

**Fonctionnalités supplémentaires** :
- Accès aux événements marqués "Membres uniquement".
- Lien d'inscription direct pour les événements réservés aux membres.

---

### 5.6 Paramètres du compte et confidentialité

**Objectif** : donner à chaque membre un contrôle total sur ses données personnelles et ses préférences.

**Utilisatrice concernée** : membre active.

**Sections** :

| Section | Contenu |
|---|---|
| Informations de connexion | Modifier email, modifier mot de passe |
| Notifications | Préférences d'envoi d'emails (nouvelles opportunités, événements, actualités BWT) |
| Confidentialité | Paramètres de visibilité du profil (reprise de la section 5.2) |
| Mes données | Télécharger mes données, Demander la suppression de mon compte |
| Désactiver mon compte | Rendre le compte inactif temporairement |

**Règles** :
- La modification de l'email nécessite une confirmation par l'ancienne adresse.
- La demande de suppression génère un ticket traité manuellement par l'admin dans un délai de 30 jours.
- La désactivation du compte masque le profil de tous les annuaires mais conserve les données.

---

## 6. Espace administration

L'espace administration est accessible uniquement aux membres disposant d'un rôle admin (modératrice ou super-administratrice). Il est distinct de l'espace membre et accessible via une URL dédiée.

---

### 6.1 Tableau de bord admin

**Objectif** : offrir une vue d'ensemble de l'activité de la communauté et des tâches à traiter en priorité.

**Utilisatrice concernée** : modératrice, super-administratrice.

**Contenu** :

| Bloc | Contenu |
|---|---|
| Candidatures en attente | Nombre et lien vers la liste |
| Membres actives | Nombre total de membres actives |
| Nouvelles membres (30 derniers jours) | Compteur |
| Opportunités actives | Nombre d'opportunités en cours |
| Opportunités expirant bientôt | Opportunités expirant dans les 7 jours |
| Événements à venir | Prochains événements |
| Articles en brouillon | Contenus non encore publiés |
| Dernière activité | Log des dernières actions admin |

---

### 6.2 Gestion des candidatures

**Objectif** : permettre à l'équipe de traiter les candidatures de manière efficace et traçable.

**Utilisatrice concernée** : modératrice, super-administratrice.

**Fonctionnement** :

**Liste des candidatures** :
- Affichage de toutes les candidatures avec statut (En attente / Validée / Rejetée / En attente d'information).
- Filtres par statut, date de soumission, domaine d'activité, pays.
- Tri par date (plus récente en premier par défaut).

**Détail d'une candidature** :
- Toutes les données soumises par la candidate.
- Historique des actions sur cette candidature.
- Note interne (visible uniquement par les admins).

**Actions disponibles** :

| Action | Effet |
|---|---|
| Valider | Crée le compte membre, envoie l'email d'invitation |
| Rejeter | Marque comme rejetée, envoie (optionnellement) un email de refus |
| Mettre en attente | Marque comme "En attente d'information" — l'admin peut envoyer un email manuel |
| Ajouter une note interne | Commentaire visible uniquement par les admins |

**Règles** :
- Toute action sur une candidature est horodatée et attribuée à l'administratrice qui l'a effectuée.
- Un email de refus ne contient jamais le motif interne saisi par l'admin.
- Une candidature rejetée peut être rouverte si nécessaire (super-admin uniquement).

---

### 6.3 Gestion des membres

**Objectif** : permettre à l'équipe de gérer l'ensemble des membres de manière centralisée.

**Utilisatrice concernée** : modératrice, super-administratrice.

**Liste des membres** :
- Toutes les membres actives, inactives et désactivées.
- Filtres par statut, domaine, pays, date d'inscription.
- Recherche par nom ou email.

**Détail d'une membre** :
- Toutes les informations du profil.
- Statut du compte (actif, inactif, désactivé).
- Date d'inscription, date de dernière connexion.
- Historique des actions admin sur ce compte.

**Actions disponibles** :

| Action | Effet | Rôle requis |
|---|---|---|
| Modifier le profil | Corriger des informations incorrectes | Modératrice |
| Désactiver le compte | Rend le compte inactif | Modératrice |
| Réactiver le compte | Remet le compte actif | Modératrice |
| Supprimer le compte | Suppression définitive des données | Super-admin |
| Changer le rôle | Attribuer / retirer un rôle admin | Super-admin |
| Envoyer un email | Email direct depuis la plateforme | Modératrice |
| Forcer la déconnexion | Invalide toutes les sessions actives | Modératrice |

**Règles** :
- Une super-administratrice ne peut pas supprimer son propre compte depuis l'admin (protection).
- Toute modification est horodatée et attribuée à l'administratrice responsable.

---

### 6.4 Gestion des opportunités

**Objectif** : permettre à l'équipe de publier, modifier et archiver les opportunités.

**Utilisatrice concernée** : modératrice, super-administratrice.

**Actions disponibles** :

| Action | Description |
|---|---|
| Créer une opportunité | Formulaire complet de création |
| Modifier une opportunité | Édition de tous les champs |
| Mettre en avant | Épingler une opportunité en haut de la liste |
| Archiver | Masquer sans supprimer |
| Supprimer | Suppression définitive |
| Marquer comme "Membres uniquement" | Restreindre l'accès aux membres connectées |

**Règles** :
- Les opportunités expirées sont automatiquement retirées de la liste principale.
- La date d'expiration est obligatoire à la création.
- Les opportunités supprimées ne sont pas récupérables.

---

### 6.5 Gestion des événements

**Objectif** : permettre à l'équipe de créer et gérer les événements BWT.

**Utilisatrice concernée** : modératrice, super-administratrice.

**Actions disponibles** :

| Action | Description |
|---|---|
| Créer un événement | Formulaire complet de création |
| Modifier un événement | Édition de tous les champs |
| Annuler un événement | Marque comme annulé, les inscrites sont notifiées |
| Marquer comme "Membres uniquement" | Restreindre l'accès aux membres connectées |
| Archiver | Basculer dans les événements passés |

---

### 6.6 Gestion du contenu éditorial

**Objectif** : permettre à l'équipe de créer et gérer les articles, portraits et ressources publiés sur la plateforme.

**Utilisatrice concernée** : modératrice, super-administratrice.

**Actions disponibles** :

| Action | Description |
|---|---|
| Créer un article | Éditeur de texte enrichi |
| Enregistrer en brouillon | Sauvegarder sans publier |
| Publier | Rendre l'article visible publiquement |
| Dépublier | Retirer de la vue publique sans supprimer |
| Modifier | Édition après publication |
| Supprimer | Suppression définitive |

**Règles** :
- Un article mentionnant une membre doit avoir été consenti par cette membre (case à cocher dans le formulaire de création, avec note interne).
- Les articles dépubliés conservent leur URL mais affichent une page "Contenu non disponible".

---

### 6.7 Gestion des partenaires

**Objectif** : gérer la liste des partenaires affichée publiquement.

**Utilisatrice concernée** : super-administratrice.

**Actions disponibles** :
- Ajouter un partenaire (nom, logo, description, lien, type, ordre).
- Modifier les informations d'un partenaire.
- Activer / Désactiver l'affichage.
- Supprimer un partenaire.
- Réordonner l'affichage (drag-and-drop ou champ d'ordre).

---

### 6.8 Gestion des rôles

**Objectif** : permettre à la super-administratrice de gérer les accès de l'équipe interne.

**Utilisatrice concernée** : super-administratrice uniquement.

**Rôles disponibles** :

| Rôle | Description |
|---|---|
| Membre active | Accès espace membre uniquement |
| Modératrice | Accès espace admin partiel (sans gestion des rôles ni suppression) |
| Super-administratrice | Accès total |

**Actions disponibles** :
- Attribuer un rôle à une membre existante.
- Retirer un rôle admin.
- Consulter la liste des administratrices actives.

**Règles** :
- Il doit toujours y avoir au moins une super-administratrice active (protection système).
- Un changement de rôle prend effet immédiatement et déconnecte la personne concernée si elle est connectée.

---

## 7. Interactions entre utilisateurs

### 7.1 Interactions publiques

| Interaction | Actrice | Cible | Mécanisme |
|---|---|---|---|
| Consulter un profil public | Visiteuse anonyme | Membre active | Page profil publique |
| Contacter un membre via profil | Visiteuse anonyme | Membre active | Formulaire de contact (si activé par la membre) — email relayé, adresse jamais révélée |
| Contacter BWT | Visiteuse anonyme | Équipe BWT | Formulaire de contact général |

### 7.2 Interactions entre membres

| Interaction | Actrice | Cible | Mécanisme |
|---|---|---|---|
| Consulter le profil d'une membre | Membre active | Membre active | Annuaire membres |
| Contacter une membre | Membre active | Membre active | Formulaire de contact intégré (si activé par la cible) — email relayé, adresse jamais révélée |

**Note V1** : il n'y a pas de messagerie interne directe en V1. Toutes les interactions passent par un formulaire de contact qui relaie les messages par email sans révéler les adresses. La messagerie directe est prévue en V2/V3.

### 7.3 Interactions admin → membres

| Interaction | Mécanisme |
|---|---|
| Notification de validation de candidature | Email automatique |
| Notification de rejet de candidature | Email automatique |
| Email d'invitation à activer le compte | Email automatique avec lien |
| Communication individuelle | Email envoyé depuis l'espace admin |
| Communication collective | Hors scope V1 — à prévoir en V2 |

---

## 8. Confidentialité et visibilité des données

### 8.1 Principes généraux

1. **Consentement explicite** : aucune donnée personnelle n'est rendue publique sans une action volontaire de la membre.
2. **Minimisation des données** : seules les données nécessaires au fonctionnement de la plateforme sont collectées.
3. **Contrôle permanent** : chaque membre peut modifier ses paramètres de confidentialité à tout moment.
4. **Transparence** : les membres savent quelles données sont collectées, pourquoi et par qui elles peuvent être vues.
5. **Droit à l'effacement** : toute membre peut demander la suppression de ses données personnelles.

### 8.2 Matrice de visibilité des données

| Donnée | Anonyme | Membre connectée | Modératrice | Super-admin |
|---|:---:|:---:|:---:|:---:|
| Prénom (si profil public) | ✓ | ✓ | ✓ | ✓ |
| Prénom (si profil privé) | — | ✓ | ✓ | ✓ |
| Nom complet (si consenti) | ✓ | ✓ | ✓ | ✓ |
| Nom complet (si non consenti) | — | — | ✓ | ✓ |
| Email | Jamais | Jamais | ✓ | ✓ |
| Téléphone | Jamais | Jamais | Jamais | Jamais* |
| Ville / Pays (si consenti) | ✓ | ✓ | ✓ | ✓ |
| Biographie | ✓ (si public) | ✓ | ✓ | ✓ |
| Compétences | ✓ (si public) | ✓ | ✓ | ✓ |
| Liens professionnels | ✓ (si public) | ✓ | ✓ | ✓ |
| Date de dernière connexion | — | — | ✓ | ✓ |
| Données de candidature | — | — | ✓ | ✓ |
| Historique des actions admin | — | — | — | ✓ |

*Le numéro de téléphone n'est jamais collecté sur la plateforme.

### 8.3 Consentement et contrôle membre

Chaque membre dispose d'un tableau de bord de confidentialité accessible depuis ses paramètres. Elle peut à tout moment :
- Modifier la visibilité de chaque champ de son profil.
- Basculer son profil de public à privé (et inversement).
- Désactiver le formulaire de contact sur son profil.
- Retirer son consentement à la mise en avant sur la page d'accueil.
- Télécharger l'ensemble de ses données personnelles (export).
- Demander la suppression de son compte et de ses données.

### 8.4 Conformité et protection des données

- La plateforme doit être conforme au RGPD (applicable aux données de ressortissantes et résidentes de l'Union Européenne) et aux bonnes pratiques internationales de protection des données.
- Une politique de confidentialité claire et lisible est accessible depuis toutes les pages (pied de page).
- Des conditions d'utilisation sont soumises à acceptation lors de la candidature.
- Les données sont stockées sur des serveurs sécurisés avec accès restreint.
- Les sauvegardes sont effectuées régulièrement.
- En cas de violation de données, les membres concernées sont notifiées dans les délais légaux applicables.

---

## 9. Parcours utilisateurs principaux

### 9.1 Visiteuse anonyme découvrant BWT

```
Arrivée sur la page d'accueil
    → Lecture de la présentation BWT
    → Consultation de l'annuaire public
        → Consultation d'un profil membre
    → Consultation des opportunités
    → Découverte de la page "Rejoindre BWT"
        → Accès au formulaire de candidature
```

**Point de friction identifié** : si l'annuaire public est vide ou peu fourni au lancement, la visiteuse n'a pas de preuve sociale. Solution : prépopuler avec les membres actuelles avant le lancement.

---

### 9.2 Candidate soumettant sa candidature

```
Page "Rejoindre BWT"
    → Lecture des informations et critères
    → Accès au formulaire de candidature
        → Remplissage du formulaire
        → Validation des conditions d'utilisation
        → Soumission
    → Email de confirmation de réception
    → Attente de traitement par l'équipe BWT
    → Email de validation ou de refus
        → Si validée : réception de l'email d'invitation
            → Clic sur le lien d'activation
            → Création du mot de passe
            → Accès au tableau de bord membre
```

---

### 9.3 Nouvelle membre activant son compte

```
Email d'invitation reçu
    → Clic sur le lien d'activation (valable 72h)
    → Page de création de mot de passe
        → Choix du mot de passe
        → Validation
    → Redirection vers le tableau de bord
    → Invitation à compléter le profil
        → Ajout photo, biographie, compétences, liens
        → Choix des paramètres de confidentialité
        → Enregistrement
    → Profil disponible dans l'annuaire membres
```

---

### 9.4 Membre gérant son profil

```
Connexion → Tableau de bord
    → Accès à "Mon profil"
        → Modification des informations
        → Ajout / modification de projets
        → Mise à jour des liens professionnels
        → Gestion des paramètres de visibilité
        → Prévisualisation du profil public
        → Enregistrement
```

---

### 9.5 Membre consultant les opportunités

```
Connexion → Tableau de bord
    → Section "Opportunités"
        → Filtrage par type / domaine / région
        → Consultation du détail d'une opportunité
            → Lien vers la source externe
            → Sauvegarde de l'opportunité (pour y revenir)
```

---

### 9.6 Administratrice traitant une candidature

```
Connexion admin → Tableau de bord admin
    → Bloc "Candidatures en attente"
        → Liste des candidatures
            → Consultation du détail d'une candidature
                → Lecture des informations soumises
                → Ajout d'une note interne (optionnel)
                → Action : Valider / Rejeter / Mettre en attente
                    → Si validée : email d'invitation automatique envoyé
                    → Si rejetée : email de refus envoyé (optionnel)
```

---

### 9.7 Administratrice publiant une opportunité

```
Connexion admin → Espace administration
    → Section "Opportunités"
        → "Créer une opportunité"
            → Remplissage du formulaire
            → Choix de la date d'expiration
            → Choix de la visibilité (publique / membres uniquement)
            → Option "Mettre en avant"
            → Publication
    → L'opportunité apparaît dans l'espace public / membre selon le choix
```

---

## 10. Notifications

### 10.1 Notifications liées à l'adhésion

| Déclencheur | Destinataire | Canal | Contenu |
|---|---|---|---|
| Soumission d'une candidature | Candidate | Email | Accusé de réception, délai de traitement indicatif |
| Nouvelle candidature reçue | Équipe admin | Email | Notification avec lien vers la candidature |
| Validation de la candidature | Candidate | Email | Félicitations, lien d'activation (valable 72h) |
| Rejet de la candidature | Candidate | Email | Message de refus respectueux (sans motif interne) |
| Lien d'activation expiré | — | — | La candidate doit contacter l'équipe manuellement |
| Compte activé avec succès | Nouvelle membre | Email | Bienvenue dans BWT, liens utiles pour démarrer |

### 10.2 Notifications liées aux opportunités

| Déclencheur | Destinataire | Canal | Contenu |
|---|---|---|---|
| Nouvelle opportunité publiée | Membres ayant activé les alertes | Email | Résumé de l'opportunité avec lien |
| Opportunité sauvegardée expirant bientôt | Membre ayant sauvegardé | Email | Rappel — la date limite approche |

**Note** : les alertes email liées aux opportunités sont optionnelles et configurables par chaque membre depuis ses paramètres.

### 10.3 Notifications liées aux événements

| Déclencheur | Destinataire | Canal | Contenu |
|---|---|---|---|
| Nouvel événement publié | Membres ayant activé les alertes | Email | Présentation de l'événement avec lien |
| Annulation d'un événement | Membres ayant manifesté leur intérêt | Email | Information d'annulation |

### 10.4 Notifications administratives

| Déclencheur | Destinataire | Canal | Contenu |
|---|---|---|---|
| Nouvelle candidature reçue | Équipe admin | Email | Alerte avec lien |
| Opportunité expirant dans 7 jours | Équipe admin | Email (digest) | Liste des opportunités concernées |
| Tentatives de connexion échouées répétées | Super-admin | Email | Alerte de sécurité |

**Règles générales sur les notifications** :
- Toutes les notifications par email sont configurables par la destinataire (opt-in/opt-out).
- Les notifications administratives ne peuvent pas être désactivées par les modératrices.
- Aucune notification ne révèle des données personnelles d'autres membres.
- Les emails envoyés depuis la plateforme utilisent un domaine BWT officiel.

---

## 11. Roadmap fonctionnelle

### 11.1 MVP — Version 1 (priorité absolue)

| Module | Fonctionnalités incluses |
|---|---|
| **Site public** | Page d'accueil, À propos/Équipe, Page "Rejoindre BWT", Contact, Partenaires |
| **Annuaire public** | Liste filtrée des membres avec profil public activé |
| **Profil public** | Page profil personnalisable avec contrôle de la visibilité |
| **Candidature** | Formulaire de candidature, traitement admin, email d'invitation |
| **Authentification** | Inscription via invitation, connexion, mot de passe oublié |
| **Espace membre** | Tableau de bord, gestion du profil, paramètres de confidentialité |
| **Opportunités** | Publication, liste filtrée (publique et membres), vue détail |
| **Événements** | Publication, liste (à venir / passés), vue détail |
| **Actualités** | Publication d'articles par l'admin, liste, vue détail |
| **Espace admin** | Tableau de bord, gestion candidatures, membres, opportunités, événements, contenu, partenaires |
| **Notifications email** | Toutes les notifications listées en section 10 |
| **Confidentialité** | Matrice de visibilité complète, paramètres par membre |

---

### 11.2 Version 2 (après validation de la V1)

| Fonctionnalité | Justification du report |
|---|---|
| Messagerie directe entre membres | Complexité technique et modération — nécessite une architecture dédiée |
| Soumission d'opportunités par des tiers | Peut être géré via le formulaire de contact en V1 |
| Communication collective admin → membres | Nécessite un outil d'emailing intégré (type newsletter) |
| Statistiques publiques de la communauté | Utile pour les partenaires, mais pas bloquant au lancement |
| Tableau de bord analytics admin | Métriques d'engagement, profils les plus consultés |
| Système de mentoring | Produit à part entière nécessitant une réflexion UX dédiée |
| Blog avec contributions membres | Gouvernance éditoriale à définir avant d'ouvrir |
| Carte géographique des membres | Nice-to-have, peu critique |
| Alertes personnalisées avancées | Filtres sauvegardés, recommandations d'opportunités |

---

### 11.3 Version 3 et au-delà

| Fonctionnalité | Vision long terme |
|---|---|
| Forum ou espace de discussion communautaire | Risque de modération — nécessite une communauté active |
| Application mobile native | Après validation de l'usage de la version web |
| Système de badges et de reconnaissance | Gamification légère pour valoriser l'engagement |
| Espace de ressources collaboratif | Bibliothèque partagée de ressources par et pour les membres |
| Intégrations tierces | Calendrier (Google Calendar), LinkedIn, outils de visioconférence |
| Monétisation / adhésion payante | Si cotisation introduite — nécessite un module de paiement |
| Programme d'ambassadrices | Gestion des représentantes régionales ou thématiques |

---

## Annexe — Glossaire

| Terme | Définition |
|---|---|
| **Profil public** | Profil d'une membre visible sans connexion, activé sur choix explicite de la membre |
| **Profil privé** | Profil visible uniquement aux membres connectées |
| **Candidature** | Demande de rejoindre BWT, soumise avant tout compte |
| **Compte actif** | Compte validé par l'équipe et activé par la membre |
| **Opportunité expirée** | Opportunité dont la date limite de candidature est dépassée |
| **Mise en avant** | Contenu (membre, opportunité) affiché en priorité sur la page d'accueil ou en tête de liste |
| **Consentement explicite** | Action volontaire et documentée d'une membre autorisant l'utilisation de ses données |
| **Super-administratrice** | Rôle admin avec accès total à toutes les fonctionnalités de gestion |
| **Modératrice** | Rôle admin avec accès partiel — peut gérer les candidatures, membres et contenus mais pas les rôles ni les suppressions |

---

*Document rédigé dans le cadre de la conception de la plateforme officielle de Beninese Women In Tech (BWT).*  
*Ce document constitue la référence fonctionnelle pour toutes les décisions de conception et de développement.*
