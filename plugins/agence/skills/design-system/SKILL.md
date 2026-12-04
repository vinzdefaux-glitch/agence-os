---
name: design-system
description: Crée ou met à jour le design system d'un site client (couleurs, typographie, espacements, composants) en l'extrayant de la maquette validée. À utiliser après validation des maquettes, avant de construire les pages.
---

# Design system du client

Applique la skill `charte-luxe`. Lis `docs/brief.md`, `CLAUDE.md` et la maquette validée dans `maquettes/` (c'est la référence visuelle). S'il n'existe pas encore de maquette validée, arrête-toi et propose de lancer `/agence:maquette` d'abord.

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
- Les tokens reprennent fidèlement la maquette validée : mêmes couleurs, mêmes polices, mêmes espacements. Ne réinvente pas la direction artistique.
- Ajoute les composants propres aux lieux d'exception : HeroImmersif (image plein écran + titre), Galerie, BlocEditorial (texte et image asymétriques), CarteEspace (suite, salle, table), BoutonReserver persistant, SelecteurLangue (FR/EN).

## Fin
Lance `/agence:qa-visuelle` sur `/styleguide`, puis note dans le Journal Claude de Notion que le design system est prêt à valider.
