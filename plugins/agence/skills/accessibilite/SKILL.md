---
name: accessibilite
description: Audit d'accessibilité (niveau WCAG 2.2 AA / RGAA) d'un site client, avec corrections. À utiliser avant mise en ligne ou après une grosse modification d'interface.
---

# Audit d'accessibilité

Vérifie et corrige, page par page :
1. **Structure** : landmarks (`header`, `nav`, `main`, `footer`), un `h1` par page, lien d'évitement « Aller au contenu ».
2. **Clavier** : tout est atteignable et utilisable au clavier, ordre de tabulation logique, focus toujours visible, pas de piège au clavier (menus, modales).
3. **Contrastes** : texte 4.5:1, grands textes et composants 3:1. Corrige dans les tokens du design system, pas au cas par cas.
4. **Images et icônes** : `alt` pertinent, ou `alt=""` si décoratif ; icônes seules accompagnées d'un `aria-label`.
5. **Formulaires** : `<label>` associés, erreurs annoncées en clair, champs obligatoires indiqués autrement que par la couleur.
6. **Médias et animation** : respect de `prefers-reduced-motion`, aucune vidéo en lecture automatique avec du son.
7. **Langue** : `lang` sur la page, et sur les passages dans une autre langue.

Avec le MCP `playwright`, teste la navigation au clavier sur l'accueil et le formulaire principal.

Compte-rendu : critères conformes, corrections faites, points restants.
