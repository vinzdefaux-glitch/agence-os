---
name: qa-visuelle
description: Ouvre le site en local dans un vrai navigateur (Playwright) et vérifie le rendu sur mobile, tablette et desktop. À utiliser après toute modification visible du site.
argument-hint: "[chemin de page, ex. /contact]"
---

# QA visuelle

1. Lance le serveur de dev en arrière-plan (`npm run dev`) s'il ne tourne pas, et note son port.
2. Avec le serveur MCP `playwright`, pour chaque page concernée (par défaut toutes les pages du plan du site) :
   - largeurs **375 px**, **768 px**, **1440 px**
   - capture d'écran et lecture de la console
3. Vérifie :
   - aucun débordement horizontal, aucun texte coupé, aucun chevauchement
   - menu mobile qui s'ouvre et se ferme, liens qui ne mènent pas à une 404
   - formulaires utilisables au clavier, focus visible
   - aucune erreur dans la console
   - images chargées, aux bonnes proportions, nettes en grand format
   - checklist de fin de la skill `charte-luxe` : le lieu domine, la retenue est respectée, rien ne fait « template »
4. Corrige ce qui est cassé, puis revérifie.
5. Rends un compte-rendu court : ✅ ce qui est bon, 🔧 ce qui a été corrigé, ⚠️ ce qui demande une décision humaine.
