# {{NOM_CLIENT}} — boutique en ligne

## Le projet
- **Client** : {{NOM_CLIENT}} ({{SECTEUR}})
- **Objectif** : {{OBJECTIF}}
- **Cible** : {{CIBLE}}
- **Ton** : {{TON}}
- **Brief complet** : `docs/brief.md`. Page Notion : {{URL_NOTION}}
- **Hébergement** : {{HEBERGEUR — à décider, Vercel recommandé pour Next.js}}

## Stack
Next.js (App Router) + Tailwind CSS + TypeScript strict.
Back-office e-commerce : **Shopify (headless)**. Le client gère produits, stocks, commandes et paiements dans Shopify ; le site lit le catalogue via la **Storefront API** et envoie le client au checkout Shopify pour payer.

## Commandes
- `npm run dev` : serveur local (http://localhost:3000)
- `npm run build` : build de production, doit toujours passer
- `npm run lint`

## Structure
```
src/
  app/                  routes (App Router)
  components/ui/        atomes du design system
  components/sections/  blocs de page réutilisables
  components/commerce/  carte produit, panier, sélecteur de variantes
  lib/shopify/          client Storefront API, requêtes GraphQL, types
  content/              textes éditoriaux
docs/                   brief, plan du site, décisions
```

## Règles e-commerce
- Les appels Shopify passent uniquement par `src/lib/shopify/` (côté serveur).
- Variables d'environnement documentées dans `.env.example`. Les vraies valeurs ne sont jamais dans le repo.
- Pages produits et collections : rendu serveur avec revalidation (ISR), données structurées `Product`.
- Le paiement se fait toujours sur le checkout Shopify : on ne manipule jamais de données de carte bancaire.
- Mentions légales, CGV, politique de retour et de confidentialité obligatoires avant la mise en ligne.

## Règles du projet
- Agence de luxe pour lieux d'exception : toute décision visuelle et éditoriale suit la skill `charte-luxe`.
- Suis les standards de l'agence (skill `standards-agence` du plugin `agence`).
- Images du lieu : `docs/images/`. Maquettes de référence : `maquettes/`.
- Couleurs, polices et espacements : uniquement les tokens du design system.
- Toute décision qui dépend du client va dans la PR, section « Questions pour le client ».

## Spécificités du client
<!-- Ajoute ici au fil du projet. -->
