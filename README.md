# Users Manager
Application de gestion d’utilisateurs réalisée en React dans le cadre d’une formation.
Elle sert de fil rouge pour pratiquer :
- JavaScript / ES6
- React (composants, hooks)
- React Router DOM
- Formulaires (contrôlés + React Hook Form)
- Appels asynchrones vers une API simulée avec `json-server`
- Gestion d’état global avec Redux Toolkit
---
## Fonctionnalités
- Affichage de la **liste des utilisateurs**
- Ajout d’un utilisateur (formulaire)
- Suppression d’un utilisateur
- Navigation par pages :
 - `/` : page d’accueil
 - `/users` : liste des utilisateurs
 - `/user/:id` : page de détail utilisateur (si implémentée)
 - `/about` : page “À propos”
 - `/contact` : page de contact (formulaire)
 - `*` : page 404
- Données persistées dans un faux backend via **JSON Server** (`db.json`)
---
## Prérequis
- Node.js (version récente LTS recommandée)
- npm ou yarn
---
## Installation
Cloner le dépôt puis installer les dépendances :
```bash 
git clone https://github.com/MeTuseL/projet-fil-rouge-forma-react-redux.git
cd projet-fil-rouge-forma-react-redux
npm install
```
---
## Lancer le projet en développement
### 1. Lancer l’API JSON Server
Le fichier `db.json` contient les utilisateurs de départ :
```json 
{
 "users": [
    { "id": 1, "name": "Alice", "email": "alice@gmail.com" },
    { "id": 2, "name": "Bob", "email": "bob@gmail.com" },
    { "id": 3, "name": "Charlie", "email": "charlie@gmail.com" }
 ]
}
```
Lancer l’API avec :
```bash
npm run api
```
Par défaut, JSON Server expose :
- GET http://localhost:3001/users
- GET http://localhost:3001/users/:id
- POST http://localhost:3001/users
- PATCH http://localhost:3001/users/:id
- DELETE http://localhost:3001/users/:id
### 2. Lancer le front React
Dans un **autre** terminal :
```bash
npm run dev
```
Puis ouvrir l’URL indiquée (souvent http://localhost:5173 avec Vite).

---
## Objectif pédagogique
Cette application sert de support pour :
- revoir les bases de JavaScript / ES6
- pratiquer React (composants, props, hooks)
- comprendre la navigation avec React Router
- s’entraîner sur les formulaires (contrôlés & React Hook Form)
- manipuler une API REST simulée avec JSON Server
- introduire la gestion d’état global avec Redux Toolkit
**Elle n’a pas vocation à être parfaite “produit”, mais à illustrer des patterns concrets que
l’on retrouve dans des applications React modernes.**