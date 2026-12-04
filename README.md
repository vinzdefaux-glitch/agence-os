# Agence OS

Le système de production de l'agence avec Claude Code : un **plugin** qui contient nos process (skills), nos spécialistes (subagents), nos garde-fous (hooks) et nos connexions (Notion, Playwright).

## Contenu

```
.claude-plugin/marketplace.json     ce repo est une marketplace de plugins
plugins/agence/
  skills/        /agence:setup-notion, nouveau-projet, maquette, design-system, brief-vers-site,
                 qa-visuelle, seo, accessibilite, livraison
                 (+ charte-luxe et standards-agence, appliquées automatiquement)
  agents/        designer-ui, dev-frontend, redacteur-seo, qa-relecteur
  hooks/         blocage des fichiers de secrets, formatage Prettier automatique
  .mcp.json      Notion (https://mcp.notion.com/mcp) et Playwright
  skills/nouveau-projet/templates/
                 vitrine/ (Astro) et ecommerce/ (Next.js + Shopify) :
                 CLAUDE.md, .claude/settings.json, workflows GitHub, brief
config-perso/CLAUDE.md               tes préférences, à copier dans ~/.claude/CLAUDE.md
```

## Installation (une fois, sur ton ordinateur)

Prérequis : Node.js 20+, Git, [GitHub CLI](https://cli.github.com) (`gh auth login`), Claude Code.

```bash
# 1. Tes préférences personnelles
mkdir -p ~/.claude && cp config-perso/CLAUDE.md ~/.claude/CLAUDE.md

# 2. Le plugin de l'agence
claude plugin marketplace add vinzdefaux-glitch/agence-os
claude plugin install agence@agence-os

# 3. Connexion à Notion (ouvre le navigateur)
claude mcp login notion        # ou /mcp dans une session Claude Code
```

Ensuite, dans un dossier de travail (ex. `~/Clients`), lance `claude` puis :

1. `/agence:setup-notion` : crée les bases Clients, Projets et Bibliothèque (une seule fois)
2. Remplis le brief d'un projet dans Notion
3. `/agence:nouveau-projet Nom du projet`, puis dans le nouveau dossier :
   déposer les photos du lieu dans `docs/images/` → `/agence:maquette` → validation client →
   `/agence:design-system` → `/agence:brief-vers-site` → `/agence:livraison`

## GitHub Actions (par repo client)

Dans le repo d'un client, lance `claude` puis `/install-github-app` : la commande installe l'app GitHub de Claude et crée le secret `CLAUDE_CODE_OAUTH_TOKEN` utilisé par les workflows du template (`@claude` dans les issues et PR, relecture automatique des PR).

## Faire évoluer le kit

Modifie un skill ou un agent, puis **augmente `version`** dans `plugins/agence/.claude-plugin/plugin.json` : les postes qui ont le plugin le mettent à jour au prochain refresh (`claude plugin marketplace update agence-os`).
