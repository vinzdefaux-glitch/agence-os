---
name: nouveau-projet
description: Démarre un nouveau projet de lieu d'exception — lit le brief dans Notion, crée le repo GitHub, installe la stack (Astro pour un site vitrine, Next.js pour un e-commerce) et la configuration Claude de l'agence.
disable-model-invocation: true
argument-hint: "[nom du projet dans Notion]"
---

# Nouveau projet client : $ARGUMENTS

## 1. Lire le brief
- Cherche le projet « $ARGUMENTS » dans la base **Projets** de Notion (serveur MCP `notion`).
- Récupère : client, type (Vitrine / Landing page / E-commerce), pages, fonctionnalités, identité, ton, mots-clés.
- S'il manque une information indispensable (type de site, pages principales), demande-la avant de continuer.

## 2. Choisir la stack
| Type | Stack | Template |
|---|---|---|
| Vitrine, Landing page | Astro + Tailwind | `templates/vitrine/` |
| E-commerce | Next.js (App Router) + Tailwind + Shopify Storefront API | `templates/ecommerce/` |

Si le brief demande autre chose (WooCommerce, espace membre…), explique le compromis et demande confirmation.

## 3. Créer le projet
Le slug = nom du client en kebab-case (ex. `boulangerie-martin`).

1. Crée le projet dans le dossier courant (`./<slug>`), qui est le dossier des clients, sauf si l'utilisateur demande un autre emplacement.
2. Installe la stack avec l'outil officiel, toujours en dernière version :
   - Vitrine : `npm create astro@latest <slug> -- --template minimal --install --git --typescript strict --yes`, puis `npx astro add tailwind --yes` et `npx astro add sitemap --yes`
   - E-commerce : `npx create-next-app@latest <slug> --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --yes`
3. Ajoute les outils de qualité : `npm i -D prettier` ; pour Astro, ajoute aussi `prettier-plugin-astro @astrojs/check typescript` (avec un `.prettierrc` qui déclare le plugin) pour que `npx astro check` fonctionne.
4. Copie le contenu du template choisi (dossier `templates/` à côté de ce fichier) dans le projet :
   - `CLAUDE.md` → remplace les `{{...}}` par les infos du brief
   - `.claude/settings.json` → remplace `{{GITHUB_OWNER}}` par le compte GitHub de l'agence (`gh api user -q .login`)
   - `.github/workflows/*.yml`
   - `docs/brief.md` → rempli avec le brief Notion complet
   - crée `docs/images/` (avec un `.gitkeep`) : c'est là que vont les photos du lieu, le logo, les plans et les inspirations
   - `.env.example` s'il existe
5. Premier commit : `chore: initialisation du projet <client>`.

## 4. Créer le repo GitHub
- `gh repo create <slug> --private --source . --push`
- Si `gh` n'est pas connecté, demande à l'utilisateur de lancer `gh auth login`.

## 5. Mettre Notion à jour
Sur la page projet : `Repo GitHub` = URL du repo, `Stack`, `Statut` = Design. Ajoute une ligne datée dans « Journal Claude ».

## 6. Conclure
Résume en 3 lignes ce qui a été créé. Rappelle à l'humain de taper `/install-github-app` dans ce repo, de choisir « Skip workflow update (configure secrets only) » puis « Create a long-lived token with your Claude subscription » : c'est ce qui active la relecture automatique des PR. Ne manipule jamais toi-même ce jeton.
Dis-lui ensuite de déposer les images du client dans `docs/images/` (via le Finder, ou en les glissant directement dans Claude Code), puis propose l'étape suivante : `/agence:maquette`.
