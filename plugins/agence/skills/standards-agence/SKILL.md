---
name: standards-agence
description: Standards de qualité et conventions de code de l'agence pour les sites Astro et Next.js. Claude s'y réfère dès qu'il écrit ou relit du code dans un projet client.
user-invocable: false
---

# Standards de l'agence

Positionnement : sites de luxe pour des lieux d'exception. Toute décision visuelle ou éditoriale suit la skill `charte-luxe`.

## Code
- TypeScript strict. Pas de `any` sauf justification en commentaire.
- Composants petits et réutilisables : `ui/` (atomes du design system), `sections/` (blocs de page), `layouts/`.
- Contenus séparés du code (collections de contenu ou fichiers de données).
- Tailwind uniquement avec les tokens du design system. Pas de valeurs arbitraires (`text-[#123456]`) sauf exception commentée.
- Zéro JavaScript côté client par défaut (Astro : islands seulement si nécessaire ; Next.js : Server Components par défaut, `"use client"` uniquement si besoin).
- Aucune dépendance ajoutée sans raison : préfère la plateforme.

## Git
- Une branche par fonctionnalité : `feat/…`, `fix/…`, `content/…`.
- Commits en français, au format Conventional Commits : `feat: ajoute la page tarifs`.
- Jamais de push direct sur `main` : toujours une Pull Request.

## Qualité minimale avant toute PR
- Build qui passe
- QA visuelle sur 3 largeurs
- Lighthouse visé : Performance ≥ 90, Accessibilité ≥ 95, SEO ≥ 95, y compris avec de grandes photos (AVIF/WebP, `srcset`, lazy loading sauf hero)
- Français et anglais par défaut, avec `hreflang` et un sélecteur de langue discret

## Sécurité
- Aucun secret dans le code : uniquement des variables d'environnement, documentées dans `.env.example`.
- Formulaires protégés contre le spam (honeypot ou Turnstile), validation côté serveur. Le champ honeypot ne doit être signalé nulle part dans le HTML livré, commentaires compris.

## Formulaires
- Tant qu'un formulaire n'est pas branché à un vrai service d'envoi, il ne doit pas faire semblant d'envoyer : l'envoi est remplacé par un appel à l'action alternatif (téléphone ou e-mail cliquable), marqué `TODO-FORM`.
- RGPD : la base légale d'une commande ou d'une demande de devis est l'exécution de mesures précontractuelles. Pas de case de consentement obligatoire pour ça : une simple mention d'information avec un lien vers la politique de confidentialité suffit. Les données sensibles (allergies, santé) demandent une case séparée et facultative.

## Données du client
- Coordonnées, horaires, prix et réseaux sociaux sont centralisés dans un seul fichier de données (`src/content/site.ts` ou équivalent) et jamais recopiés en dur dans les textes. Téléphone en `tel:`, e-mail en `mailto:`.
- Les libellés d'interface (« obligatoire », « Erreur : »…) passent par des props ou un fichier de libellés, pas en dur dans les composants `ui/`.

## SEO technique
- Une seule convention d'URL, avec ou sans barre finale, identique dans les canonical, le sitemap et les liens internes (régler `trailingSlash` dans la config).
- Les pages en `noindex` (404, styleguide) n'ont pas de balise canonical.

## Communication
- Tout ce qui demande une décision du client est listé dans la PR sous « Questions pour le client ».
- L'avancement est noté dans le Journal Claude de la page projet Notion.
