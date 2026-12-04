---
name: maquette
description: Produit des maquettes haute fidélité d'un site de lieu d'exception à partir du brief et des images du client (photos, logo, plans, inspirations), à montrer au client avant tout développement. À utiliser au début d'un projet ou pour explorer une nouvelle page.
argument-hint: "[page à maquetter, ou vide pour accueil + une page clé]"
---

# Maquettes du lieu

Applique la skill `charte-luxe` à chaque décision.

## 1. Rassembler la matière
- Lis `docs/brief.md` et `CLAUDE.md`.
- Liste tout ce qui se trouve dans `docs/images/` : photos du lieu, logo, plans, inspirations envoyées par le client. **Regarde chaque image**. Pour chacune, note dans `docs/images/inventaire.md` le sujet, l'ambiance, la lumière, les couleurs dominantes, la qualité (utilisable en grand ou non) et l'usage possible (hero, détail, galerie).
- Des images peuvent aussi arriver directement dans la conversation, collées ou glissées par l'humain. Enregistre-les dans `docs/images/` avec un nom parlant.
- S'il n'y a aucune photo du lieu, dis-le clairement : la maquette utilisera des emplacements `TODO-PHOTO` sobres, avec la description du cadrage. Ne cherche pas d'images sur le web pour les faire passer pour le lieu.

## 2. Direction artistique
Délègue au subagent **designer-ui**, en lui transmettant le brief et l'inventaire des images. Il propose **2 directions** dans l'univers luxe, distinctes l'une de l'autre, avec une palette tirée des photos, un couple de polices, un rythme de mise en page et l'intention éditoriale. Présente-les à l'humain et **attends son choix**.

## 3. Construire les maquettes
- Le dossier `maquettes/` est indépendant du site : HTML et CSS autonomes, sans build, que l'on ouvre directement dans un navigateur. Les maquettes peuvent être jetées et refaites sans toucher au code du site.
- Par défaut, maquette l'**accueil** et **une page clé** choisie selon le brief (suites, table, événements…), ou la page passée en argument.
- Utilise les vraies photos de `docs/images/` (chemins relatifs). Écris de vrais textes, dans le ton de la charte et en français : pas de lorem ipsum. Le subagent **redacteur-seo** peut fournir les textes.
- Prévois la version mobile dans le même fichier (responsive).

## 4. Exporter et vérifier
- Avec le MCP `playwright`, ouvre chaque maquette et fais des captures pleine page en **1440 px** et en **390 px** dans `maquettes/exports/` (`accueil-desktop.png`, `accueil-mobile.png`, etc.).
- Relis les captures avec la checklist de fin de `charte-luxe`, puis corrige jusqu'à ce que tout soit coché.
- Demande ensuite au subagent **designer-ui** une critique sans complaisance des captures. Applique ce qui est pertinent.

## 5. Présenter
- Ouvre les maquettes dans le navigateur de l'humain : `open maquettes/index.html` sur Mac. Crée un `maquettes/index.html` qui liste les pages et les captures.
- Résume en quelques lignes la direction retenue, ce que montrent les maquettes, et les `TODO-PHOTO` avec leur brief photo.
- Commit sur une branche `maquettes/v1` et ouvre une Pull Request avec les captures en pièces jointes dans la description. C'est le support à envoyer au client.
- Ajoute une ligne au Journal Claude de Notion.

## Après validation du client
La maquette validée devient la référence. `/agence:design-system` en extrait les tokens et les composants, puis `/agence:brief-vers-site` construit le site en suivant fidèlement la maquette.
