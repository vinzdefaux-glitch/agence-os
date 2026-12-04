---
name: livraison
description: Checklist de mise en ligne d'un site client (contrôles finaux, déploiement, nom de domaine, mise à jour Notion). À lancer quand le client a validé la recette.
disable-model-invocation: true
---

# Mise en ligne

## 1. Contrôles bloquants
Si un seul échoue, on s'arrête et on le signale.
- `npm run build` sans erreur ni warning important
- `/agence:seo` et `/agence:accessibilite` sans point bloquant
- plus aucun `TODO-IMAGE`, `TODO` ou lorem ipsum (`grep -rn "TODO\|lorem" src/`)
- mentions légales, politique de confidentialité et gestion des cookies présentes (obligatoires en France ; pour l'e-commerce, CGV en plus)
- formulaire de contact testé, avec une adresse de réception confirmée par l'humain
- e-commerce : parcours d'achat testé en mode test du prestataire de paiement

## 2. Déploiement
Lis l'hébergeur dans `CLAUDE.md`. S'il n'est pas renseigné, demande à l'humain de choisir, recommandation à l'appui :
- **Vercel** : idéal pour Next.js ; une preview par Pull Request.
- **Netlify** : très bien pour Astro ; formulaires intégrés.
- **Cloudflare Pages** : très rapide, offre gratuite généreuse.

Guide l'humain pour relier le repo GitHub à l'hébergeur (étape faite par lui, dans l'interface de l'hébergeur) et renseigner les variables d'environnement de `.env.example`. Ne demande jamais de clé dans le chat et ne l'écris dans aucun fichier.

## 3. Nom de domaine
Donne à l'humain les enregistrements DNS exacts à créer chez le registrar du client, puis vérifie HTTPS et la redirection `www` ↔ domaine nu.

## 4. Après la mise en ligne
- Vérifie la prod avec `/agence:qa-visuelle` sur l'URL publique.
- Notion : `Statut` = En ligne, `URL de prod`, date de livraison, ligne dans le Journal Claude.
- Rédige pour le client un court mail de livraison (liens, accès, comment demander une modification) et montre-le à l'humain sans l'envoyer.
