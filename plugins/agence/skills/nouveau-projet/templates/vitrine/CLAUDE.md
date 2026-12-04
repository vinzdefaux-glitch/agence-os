# {{NOM_CLIENT}} — site vitrine

## Le projet
- **Client** : {{NOM_CLIENT}} ({{SECTEUR}})
- **Objectif** : {{OBJECTIF}}
- **Cible** : {{CIBLE}}
- **Ton** : {{TON}}
- **Brief complet** : `docs/brief.md`. Page Notion : {{URL_NOTION}}
- **Hébergement** : {{HEBERGEUR — à décider}}

## Stack
Astro + Tailwind CSS + TypeScript strict. Site statique, zéro JS client par défaut.

## Commandes
- `npm run dev` : serveur local (http://localhost:4321)
- `npm run build` : build de production, doit toujours passer
- `npm run preview` : prévisualise le build

## Structure
```
src/
  components/ui/        atomes du design system
  components/sections/  blocs de page réutilisables
  layouts/              gabarits de page (SEO, header, footer)
  content/              textes et données (collections Astro)
  pages/                routes
  styles/global.css     tokens du design system (@theme)
docs/                   brief, plan du site, décisions
```

## Règles du projet
- Agence de luxe pour lieux d'exception : toute décision visuelle et éditoriale suit la skill `charte-luxe`.
- Suis les standards de l'agence (skill `standards-agence` du plugin `agence`).
- Images du lieu : `docs/images/`. Maquettes de référence : `maquettes/`.
- Couleurs, polices et espacements : uniquement les tokens de `src/styles/global.css`.
- Toute décision qui dépend du client va dans la PR, section « Questions pour le client ».

## Spécificités du client
<!-- Ajoute ici au fil du projet : contraintes, préférences exprimées, choses à ne pas faire. -->
