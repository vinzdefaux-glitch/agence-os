---
name: design-system
description: Crée ou met à jour le design system d'un site client (couleurs, typographie, espacements, composants de base) à partir du brief. À utiliser avant de construire les pages, ou quand le client change son identité visuelle.
---

# Design system du client

Lis `docs/brief.md` et `CLAUDE.md`. Délègue la direction artistique au subagent **designer-ui**, puis implémente.

## Livrables
1. **Tokens** dans le CSS global (`src/styles/global.css`), via `@theme` de Tailwind :
   - couleurs : `primary`, `secondary`, `accent`, `neutral` en nuances 50→950, plus `success`, `warning`, `danger`
   - polices : `--font-display` (titres), `--font-body` (texte). Uniquement des Google Fonts ou des polices auto-hébergées sous licence libre, chargées avec `font-display: swap`.
   - échelle typographique fluide avec `clamp()`
   - rayons, ombres, espacements de section
2. **Composants de base** dans `src/components/ui/` : Button (primaire, secondaire, lien), Container, Section, Heading, Card, Badge, Input, Textarea.
3. **Page `/styleguide`** (non indexée : `noindex`) qui montre tous les tokens et composants. C'est ce que le client valide en premier.

## Règles
- Contraste AA minimum : 4.5:1 pour le texte, 3:1 pour les grands titres et les éléments d'interface.
- Pas de couleur codée en dur dans les composants : uniquement les tokens.
- Mobile first.
- Si le client n'a pas d'identité visuelle, propose 2 directions contrastées (nom, palette, polices, intention) et laisse l'humain choisir avant de coder.

## Fin
Lance `/agence:qa-visuelle` sur `/styleguide`, puis note dans le Journal Claude de Notion que le design system est prêt à valider.
