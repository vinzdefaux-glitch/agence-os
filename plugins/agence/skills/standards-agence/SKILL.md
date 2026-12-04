---
name: standards-agence
description: Standards de qualité et conventions de code de l'agence pour les sites Astro et Next.js. Claude s'y réfère dès qu'il écrit ou relit du code dans un projet client.
user-invocable: false
---

# Standards de l'agence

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
- Lighthouse visé : Performance ≥ 90, Accessibilité ≥ 95, SEO ≥ 95

## Sécurité
- Aucun secret dans le code : uniquement des variables d'environnement, documentées dans `.env.example`.
- Formulaires protégés contre le spam (honeypot ou Turnstile), validation côté serveur.

## Communication
- Tout ce qui demande une décision du client est listé dans la PR sous « Questions pour le client ».
- L'avancement est noté dans le Journal Claude de la page projet Notion.
