# 💰 Banko Perso

Application web full-stack pour gérer vos transactions bancaires avec recherche avancée et statistiques en temps réel.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-24_LTS-339933?logo=node.js)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker)

## ✨ Fonctionnalités

- ✅ **CRUD complet** - Créer, lire, modifier, supprimer des transactions
- 📊 **Statistiques en temps réel** - Revenus, dépenses, solde
- 🔍 **Recherche avancée** - Par description, catégorie, montant, date
- 🎨 **Interface moderne** - Thème sombre avec design épuré
- 💾 **Base de données SQLite** - Persistance des données
- 🐳 **Dockerisé** - Déploiement simple et reproductible
- 📱 **Responsive** - Fonctionne sur desktop et mobile

## 🚀 Démarrage rapide

### Prérequis

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Git](https://git-scm.com/)

### Installation

```bash
# Cloner le projet
git clone https://github.com/Bypus/gbanko-perso.git
cd banko-perso

# Lancer avec Docker
docker-compose up --build
```

**C'est tout !** 🎉

L'application sera accessible sur :
- **Frontend** : http://localhost:3000
- **Backend API** : http://localhost:3001

## 🏗️ Architecture

```
banko-perso/
├── frontend/                # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/     # Composants réutilisables
│   │   ├── hooks/          # Hooks personnalisés
│   │   ├── services/       # API calls
│   │   ├── types/          # Types TypeScript
│   │   └── App.tsx         # Composant principal
│   ├── Dockerfile
│   └── package.json
│
├── backend/                 # Node.js + Express + SQLite
│   ├── data/               # Base de données (ignoré par git)
│   ├── server.js           # API REST
│   ├── seed.js             # Script de peuplement
│   ├── Dockerfile
│   └── package.json
│
├── .devcontainer/          # Configuration Dev Containers
├── docker-compose.yml      # Orchestration Docker
└── README.md
```

## 🛠️ Technologies

### Frontend
- **React 19** - Framework UI
- **TypeScript 5.7** - Typage statique
- **Vite 7** - Build tool ultra-rapide
- **Tailwind CSS 3.4** - Styles utilitaires
- **Lucide React** - Icônes modernes

### Backend
- **Node.js 24 LTS** - Runtime JavaScript
- **Express 4** - Framework web
- **Better-SQLite3** - Base de données SQLite
- **CORS** - Cross-Origin Resource Sharing

### DevOps
- **Docker & Docker Compose** - Conteneurisation
- **VSCode Dev Containers** - Environnement de développement

## 📝 Commandes utiles

### Développement

```bash
# Démarrer l'application
docker-compose up

# Démarrer en arrière-plan
docker-compose up -d

# Voir les logs
docker-compose logs -f

# Arrêter l'application
docker-compose down

# Reconstruire après modification
docker-compose up --build
```

### Peuplement de la base de données

```bash
# Ajouter 50 transactions de test
docker-compose exec backend npm run seed

# Ajouter 100 transactions
docker-compose exec backend npm run seed 100

# Vider la base de données
docker-compose exec backend npm run seed:clear

# Recommencer à zéro avec 50 transactions
docker-compose exec backend npm run seed:reset
```

### Accès à la base de données

```bash
# Entrer dans le conteneur backend
docker-compose exec backend sh

# Ouvrir SQLite
sqlite3 /app/data/bank.db

# Exemples de requêtes
SELECT * FROM transactions ORDER BY date DESC LIMIT 10;
SELECT COUNT(*) FROM transactions;
.exit
```

## 🎨 Thème personnalisé

L'application utilise un thème sombre élégant :
- **Fond principal** : `#0A0A0A`
- **Cartes** : `#1A1A1A`
- **Accent** : `#E07B00` (Orange)

Modifiable dans les composants Tailwind.

## 🔧 Configuration VSCode (optionnel)

Pour développer avec VSCode Dev Containers :

1. Installer l'extension **Dev Containers**
2. Ouvrir le projet dans VSCode
3. `Ctrl + Shift + P` → "Dev Containers: Reopen in Container"

Toutes les dépendances et extensions seront installées automatiquement !

## 📊 API Endpoints

### Transactions
- `GET /api/transactions` - Liste toutes les transactions
- `GET /api/transactions/:id` - Détails d'une transaction
- `POST /api/transactions` - Créer une transaction
- `PUT /api/transactions/:id` - Modifier une transaction
- `DELETE /api/transactions/:id` - Supprimer une transaction

### Statistiques
- `GET /api/stats` - Statistiques globales

### Health Check
- `GET /health` - Vérifier l'état de l'API

## 🤝 Contribution

Les contributions sont les bienvenues !

1. Forkez le projet
2. Créez votre branche (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add AmazingFeature'`)
4. Pushez vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🎯 Roadmap

- [ ] Export CSV/PDF
- [ ] Graphiques interactifs (Chart.js)
- [ ] Authentification utilisateur
- [ ] Multi-comptes bancaires
- [ ] Transactions récurrentes
- [ ] Budget mensuel par catégorie
- [ ] Notifications et alertes
- [ ] Mode PWA (Progressive Web App)

## 💡 Support

Des questions ? Ouvrez une [issue](https://github.com/Bypus/banko-perso/issues) !

---

Fait avec ❤️ et ☕