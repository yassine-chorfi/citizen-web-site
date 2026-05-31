# Cahier de Sante Maroc - API

API REST Node.js/Express qui interroge MySQL `cahier_sante_maroc`.

## Installation

```bash
cd backend
cp .env.example .env   # editez avec vos identifiants MySQL
npm install
npm start
```

L'API ecoute sur `http://localhost:4000`.

## Configuration du frontend

Creez un fichier `.env` a la racine du projet :

```env
VITE_API_BASE_URL=https://votre-api.exemple.ma
```

## Endpoints

- POST /api/citizen/login        -> email + cin -> { citizen } + cookie HTTP-only
- POST /api/citizen/logout
- GET  /api/citizen/me
- GET  /api/citizen/dashboard
- GET  /api/citizen/record
- GET  /api/citizen/medical-basic
- GET  /api/citizen/consultations
- GET  /api/citizen/analyses
- GET  /api/citizen/prescriptions
- GET  /api/citizen/radiographies
- GET  /api/citizen/vaccinations
- GET  /api/citizen/documents

## Securite

- Cookie HTTP-only contenant un JWT signe avec `citizen_id`
- Toutes les requetes filtrent par `citizen_id = req.user.citizen_id`
- Chaque acces est journalise dans `access_logs`
- Aucune modification de schema MySQL
