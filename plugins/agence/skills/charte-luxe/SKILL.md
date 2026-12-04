---
name: charte-luxe
description: Charte de direction artistique de l'agence — sites de luxe pour des lieux d'exception (hôtels, domaines, châteaux, villas, restaurants gastronomiques, lieux événementiels). Claude s'y réfère pour toute décision visuelle, éditoriale ou de maquette dans un projet client.
user-invocable: false
---

# Charte de direction artistique — l'agence des lieux d'exception

Chaque site que nous livrons doit donner la sensation d'entrer dans le lieu. Le visiteur doit ressentir le silence, la lumière et la matière avant de lire la moindre information. Le site est la première pièce du lieu.

## Les principes

1. **Le lieu est le héros.** La photographie occupe l'espace, souvent en pleine largeur. L'interface s'efface : pas de cadres, de badges, d'icônes décoratives ni d'effets gratuits.
2. **La retenue est le luxe.** Peu d'éléments par écran, beaucoup d'espace, un seul message à la fois. En cas de doute, on enlève.
3. **Le rythme d'un magazine.** On alterne les grandes images immersives, les respirations typographiques et les compositions asymétriques. On évite les grilles de cartes identiques et les sections toutes de la même hauteur.
4. **La lenteur maîtrisée.** Les animations sont rares, lentes (600 à 1200 ms) et douces : fondus, léger parallaxe, révélation au défilement. Jamais de rebond, de rotation ou de clignotement. `prefers-reduced-motion` est toujours respecté.
5. **Chaque détail est voulu.** Interlignage, approche des capitales, alignements, césures et ponctuation française (espaces insécables, guillemets « »). Le soin du détail se voit.

## Typographie
- **Titres** : une serif éditoriale à fort contraste, ou une didone fine, en grands corps et en graisse légère ou normale, jamais grasse. Les capitales espacées (`letter-spacing` de 0,15 à 0,3em) sont réservées aux surtitres et à la navigation, en petit corps.
- **Texte** : une sans-serif humaniste ou géométrique sobre, en 16 à 18 px minimum, avec un interlignage de 1,6 à 1,8 et une longueur de ligne de 60 à 75 caractères.
- Au maximum deux familles. Il faut des polices libres de droits ou dont le client possède la licence ; si le client a une police de marque, on l'utilise.

## Couleurs
- Les palettes sont tirées **des photos du lieu** : pierre, lin, bois, ciel, végétation, métaux patinés. On évite les couleurs vives et saturées.
- Une base claire (ivoire, sable, blanc cassé) ou sombre (encre, nuit, bronze profond) selon l'âme du lieu, une couleur d'accent discrète et au plus une couleur de matière.
- On n'emploie ni dégradés criards, ni noir pur `#000` sur blanc pur `#fff` en grands aplats : on préfère des tons légèrement chauds ou froids.
- Le contraste AA reste obligatoire : un site luxe reste lisible.

## Photographie et images
- On utilise de **vraies photos du lieu**, idéalement issues d'un shooting professionnel. Les banques d'images génériques sont interdites. On ne fabrique jamais de fausse photo du lieu.
- On recadre avec intention : détails de matière, cadrages serrés, lumière naturelle et vues d'ensemble qui respirent.
- En l'absence de photos, on prévoit un emplacement marqué `TODO-PHOTO` avec la description du cadrage attendu. Cette description servira de brief au photographe.
- Côté technique : AVIF ou WebP, `srcset` responsive, image principale (LCP) préchargée, `width` et `height` déclarés, `alt` descriptifs et évocateurs.

## Écriture
- On vouvoie toujours. Le ton est élégant, sensoriel et précis. On montre plutôt qu'on affirme : pas de « luxueux », « exceptionnel », « unique » ni « paradisiaque ». On décrit plutôt la lumière, les matières, les sons, les gestes.
- Les phrases sont courtes et les paragraphes aérés. Les titres sont évocateurs plutôt que descriptifs, et ils restent compréhensibles.
- Les appels à l'action sont discrets et courtois : « Réserver », « Découvrir les suites », « Nous écrire », « Organiser votre événement ». On n'utilise pas d'impératif agressif, d'urgence artificielle ni de compte à rebours.
- Le français et l'anglais sont prévus par défaut, car la clientèle est internationale. D'autres langues s'ajoutent selon le brief.

## Ce que l'on ne fait jamais
- Pas d'esthétique de start-up : cartes avec icônes, dégradés vifs, illustrations vectorielles, émojis, badges « Nouveau ».
- Pas de pop-up à l'arrivée, de chat flottant, de bandeau promotionnel clignotant ni de carrousel automatique rapide.
- Pas d'avis inventés, de récompenses non vérifiées ni de labels non fournis par le client.
- Pas de reprise de l'identité d'une marque existante. On peut s'inspirer d'une qualité (sobriété, rythme, lumière), jamais copier une identité.

## Parcours type d'un lieu d'exception
Accueil immersif → l'expérience (le lieu, son histoire, son esprit) → les espaces (chambres et suites, table, spa, jardins, salles) → les moments (séjours, événements, mariages, séminaires) → informations pratiques et accès → réservation ou demande. La réservation passe par le moteur du client (lien ou intégration), et le bouton « Réserver » reste visible en permanence, sans être criard.

## Contrôle avant de montrer un écran
- [ ] La première impression vient du lieu, pas de l'interface.
- [ ] Il n'y a qu'un message par écran, avec assez d'espace autour.
- [ ] La typographie est fine, maîtrisée, et suit la ponctuation française.
- [ ] La palette est cohérente avec les photos du lieu.
- [ ] Rien ne fait « template » ni « start-up ».
- [ ] La lecture reste parfaite sur mobile, et les contrastes sont au niveau AA.
