---
name: seo
description: Audit et correction SEO technique et éditorial d'un site client (balises, données structurées, sitemap, performance). À utiliser avant chaque mise en ligne ou à la demande.
---

# Audit SEO

## Technique (à corriger directement)
- Chaque page : un `<title>` unique (≤ 60 caractères), une meta description (≤ 155), un seul `<h1>`, une hiérarchie Hn logique.
- URL canonique, balises Open Graph et Twitter, favicon, `lang="fr"` sur `<html>`.
- `sitemap.xml` et `robots.txt` générés ; pages de test (`/styleguide`) en `noindex`.
- Données structurées JSON-LD : `Organization` ou `LocalBusiness` (adresse, horaires, zone) sur l'accueil ; `Product` et `BreadcrumbList` pour l'e-commerce ; `FAQPage` si une FAQ existe.
- Images : `alt` renseignés, formats modernes, dimensions déclarées, lazy loading sous la ligne de flottaison.
- Performance : lance un build puis vérifie qu'aucune page n'embarque de JS inutile. Signale tout bundle anormalement lourd.

## Éditorial (proposer, ne pas imposer)
- Vérifie que les mots-clés du brief apparaissent dans les titres et les premiers paragraphes, sans bourrage.
- SEO local si le client a une zone géographique : ville dans le title de l'accueil, page contact avec adresse et carte.
- Propose 3 idées de contenus (articles, pages services) pour la suite.

## Compte-rendu
Un tableau : point vérifié / état / action faite ou à faire.
