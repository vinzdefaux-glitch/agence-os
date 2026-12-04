---
name: brief-vers-site
description: Construit les pages du site client à partir du brief et du design system validé. À utiliser pour produire une première version complète du site ou une nouvelle page.
argument-hint: "[page précise, ou vide pour tout le site]"
---

# Du brief au site

Prérequis : `docs/brief.md` rempli, maquette validée dans `maquettes/` et design system en place (sinon, lance d'abord `/agence:maquette` puis `/agence:design-system`). Applique la skill `charte-luxe` : le site doit reproduire fidèlement la maquette validée.

## 1. Plan
Établis l'arborescence : pages, sections de chaque page, appels à l'action. Écris-la dans `docs/plan-du-site.md` et montre-la à l'humain. Pour un site complet, attends sa validation avant de coder.

## 2. Contenus
Délègue au subagent **redacteur-seo** les textes de chaque page (titres, paragraphes, CTA, balises title et meta description), dans le ton du brief. Les textes vont dans `src/content/` (collections Astro) ou `src/content/*.ts` (Next.js), jamais en dur dans les composants.
Si le client a fourni ses textes, utilise-les et ne fais que les ajuster pour le web.

## 3. Pages
Délègue au subagent **dev-frontend** la construction, page par page, en n'utilisant que les composants du design system.
Les sections récurrentes (hero, bénéfices, témoignages, FAQ, contact, footer) vont dans `src/components/sections/` pour être réutilisées.

Images : les photos du lieu viennent de `docs/images/`, servies avec `<Image>` d'Astro ou `next/image` (AVIF ou WebP, `srcset`, hero préchargé, `alt` évocateur). Sans photo du lieu, utilise un emplacement sobre marqué `TODO-PHOTO`, avec le cadrage attendu. N'utilise jamais une photo trouvée sur le web pour la faire passer pour le lieu.
Langues : français et anglais par défaut (i18n natif du framework), sauf mention contraire du brief.

## 4. Vérifications
1. `npm run build` doit passer sans erreur.
2. `/agence:qa-visuelle`
3. `/agence:seo` et `/agence:accessibilite`

## 5. Livraison interne
Crée une branche `feat/<page-ou-v1>`, commit, push, puis ouvre une Pull Request (`gh pr create`) qui décrit le contenu et liste les `TODO-IMAGE` et les questions pour le client. Mets à jour le Journal Claude dans Notion.
