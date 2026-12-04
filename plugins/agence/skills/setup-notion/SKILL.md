---
name: setup-notion
description: Crée dans Notion l'espace de travail de l'agence (bases Clients, Projets, Bibliothèque). À lancer une seule fois, au démarrage de l'agence.
disable-model-invocation: true
---

# Mise en place de l'espace Notion de l'agence

Utilise le serveur MCP `notion`. S'il demande une authentification, dis à l'utilisateur de taper `/mcp` puis de se connecter à Notion, et attends.

## 1. Vérifier l'existant
Cherche dans Notion une page « Agence OS ». Si elle existe, liste ce qu'elle contient et demande avant de modifier quoi que ce soit.

## 2. Créer la page racine « Agence OS »
Avec une courte intro : « Espace de pilotage de l'agence. Claude Code lit et met à jour ces bases. »

## 3. Créer trois bases de données sous cette page

### Clients
| Propriété | Type |
|---|---|
| Nom | Titre |
| Contact | Texte |
| Email | Email |
| Téléphone | Téléphone |
| Secteur | Sélection |
| Statut | Sélection : Prospect, Devis envoyé, Client actif, Ancien client |
| Projets | Relation → Projets |
| Notes | Texte |

### Projets
| Propriété | Type |
|---|---|
| Nom | Titre |
| Client | Relation → Clients |
| Type | Sélection : Vitrine, Landing page, E-commerce |
| Type de lieu | Sélection : Hôtel, Domaine / Château, Villa, Restaurant, Lieu événementiel, Spa |
| Stack | Sélection : Astro, Next.js |
| Statut | Statut : Brief, Design, Développement, Recette client, En ligne, Maintenance |
| Repo GitHub | URL |
| URL de preview | URL |
| URL de prod | URL |
| Date de livraison | Date |
| Budget | Nombre (€) |

Chaque page Projet suit ce **modèle de brief** (crée un template de base de données si l'API le permet, sinon une page « Modèle de brief » à dupliquer) :

```
## Le lieu (histoire, esprit, ce qui le rend unique)
## Objectif du site
## Clientèle (origine, attentes, langues)
## Pages souhaitées
## Fonctionnalités (formulaire, réservation, paiement, blog…)
## Identité visuelle (logo, charte existante, sites et maisons qui inspirent le client)
## Photos (shooting existant ? à prévoir ? droits d'usage)
## Réservation (moteur utilisé, lien)
## Ton éditorial
## Contenus fournis par le client
## Mots-clés SEO / zone géographique
## Contraintes (délai, hébergement, nom de domaine)
## Journal Claude   ← Claude écrit ici l'avancement
```

### Bibliothèque
Base de connaissances de l'agence : process, retours clients, composants réutilisables, prompts qui marchent.
| Propriété | Type |
|---|---|
| Titre | Titre |
| Catégorie | Sélection : Process, Design, Code, SEO, Commercial, Retour d'expérience |
| Lien | URL |

## 4. Finir
Donne à l'utilisateur le lien de la page « Agence OS » et propose de créer un premier client de test.
