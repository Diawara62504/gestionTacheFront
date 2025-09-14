# TaskManager - Gestionnaire de Tâches

Une application React moderne et complète pour la gestion de tâches, développée avec les meilleures pratiques et technologies actuelles.

## 🚀 Fonctionnalités

### ✨ Fonctionnalités principales
- **Authentification sécurisée** avec JWT
- **Gestion complète des tâches** (CRUD)
- **Interface moderne et responsive** avec Tailwind CSS
- **Animations fluides** avec Framer Motion
- **Notifications en temps réel** avec React Hot Toast
- **Persistance locale** avec localStorage
- **Filtrage et recherche** des tâches
- **Statistiques détaillées** des tâches
- **Design responsive** pour tous les appareils

### 🎯 Fonctionnalités des tâches
- Création, modification et suppression de tâches
- Gestion des priorités (faible, moyenne, haute)
- Suivi des statuts (à faire, en cours, fait)
- Attribution de tâches à des utilisateurs
- Filtrage par statut et priorité
- Statistiques de progression

### 🔐 Authentification
- Inscription et connexion sécurisées
- Gestion des rôles (membre, admin)
- Protection des routes
- Persistance de session

## 🛠️ Technologies utilisées

### Frontend
- **React 19** - Bibliothèque UI moderne
- **React Router DOM** - Navigation et routing
- **Tailwind CSS** - Framework CSS utilitaire
- **Framer Motion** - Animations et transitions
- **React Hot Toast** - Notifications
- **Axios** - Client HTTP

### Outils de développement
- **Vite** - Build tool rapide
- **ESLint** - Linting du code
- **Jest** - Framework de tests
- **React Testing Library** - Tests des composants
- **Babel** - Transpilation JavaScript

### Backend (API)
- **Node.js** avec Express
- **MongoDB** avec Mongoose
- **JWT** pour l'authentification
- **API RESTful** complète

## 📦 Installation

### Prérequis
- Node.js (version 18 ou supérieure)
- npm ou yarn
- Accès au backend API

### Installation des dépendances
```bash
npm install
```

### Configuration
1. Assurez-vous que le backend est démarré et accessible
2. L'URL de l'API est configurée dans `src/services/apiService.js`
3. Par défaut, l'API pointe vers : `https://gestiont-ches.onrender.com`

### Démarrage en développement
```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

## 🧪 Tests

### Exécution des tests
```bash
# Tous les tests
npm test

# Tests en mode watch
npm run test:watch

# Tests avec couverture
npm test -- --coverage
```

### Tests disponibles
- **TaskItem.test.jsx** - Tests du composant de tâche
- **TaskForm.test.jsx** - Tests du formulaire de tâche
- **AuthContext.test.jsx** - Tests du contexte d'authentification

## 🏗️ Structure du projet

```
src/
├── components/           # Composants réutilisables
│   ├── ProtectedRoute.jsx
│   └── ...
├── contexts/            # Contextes React
│   ├── AuthContext.jsx
│   └── ...
├── hooks/               # Hooks personnalisés
│   ├── useTasks.js
│   └── ...
├── pages/               # Pages de l'application
│   ├── components/      # Composants spécifiques aux pages
│   │   ├── NavBar.jsx
│   │   ├── TaskForm.jsx
│   │   ├── TaskStats.jsx
│   │   └── ...
│   ├── task/           # Composants liés aux tâches
│   │   ├── TaskItem.jsx
│   │   ├── TaskList.jsx
│   │   └── ...
│   ├── user/           # Pages d'authentification
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── Accueil.jsx
│   ├── Dashboard.jsx
│   └── NotFound.jsx
├── services/           # Services API
│   └── apiService.js
├── App.jsx            # Composant principal
└── main.jsx          # Point d'entrée
```

## 🎨 Design et UX

### Palette de couleurs
- **Primaire** : Rouge (#EF4444)
- **Secondaire** : Gris (#6B7280)
- **Succès** : Vert (#10B981)
- **Attention** : Jaune (#F59E0B)
- **Erreur** : Rouge (#EF4444)

### Responsive Design
- **Mobile First** - Optimisé pour les appareils mobiles
- **Breakpoints** - sm (640px), md (768px), lg (1024px), xl (1280px)
- **Navigation adaptative** selon la taille d'écran

## 🚀 Déploiement

### Build de production
```bash
npm run build
```

### Déploiement sur Vercel
1. Connectez votre repository GitHub à Vercel
2. Configurez les variables d'environnement si nécessaire
3. Déployez automatiquement

### Déploiement sur Netlify
1. Connectez votre repository GitHub à Netlify
2. Configurez le build command : `npm run build`
3. Configurez le publish directory : `dist`
4. Déployez

## 📱 Utilisation

### Pour les utilisateurs
1. **Inscription** - Créez un compte avec email et mot de passe
2. **Connexion** - Connectez-vous avec vos identifiants
3. **Dashboard** - Accédez à votre tableau de bord personnel
4. **Création de tâches** - Ajoutez de nouvelles tâches avec titre, description, priorité
5. **Gestion** - Modifiez, supprimez ou changez le statut de vos tâches
6. **Filtrage** - Filtrez vos tâches par statut ou priorité
7. **Statistiques** - Consultez vos statistiques de productivité

### Fonctionnalités avancées
- **Persistance** - Vos données sont sauvegardées localement et sur le serveur
- **Synchronisation** - Synchronisation automatique avec le backend
- **Notifications** - Notifications en temps réel des actions
- **Animations** - Interface fluide avec animations

## 🔧 Optimisations

### Performance
- **React.memo** - Mémorisation des composants
- **useCallback** - Mémorisation des fonctions
- **useMemo** - Mémorisation des calculs
- **Lazy loading** - Chargement paresseux des composants

### Code Quality
- **ESLint** - Linting automatique
- **Tests unitaires** - Couverture de tests
- **Composants réutilisables** - Architecture modulaire
- **Hooks personnalisés** - Logique métier réutilisable

## 🤝 Contribution

### Guidelines
1. Fork le projet
2. Créez une branche feature (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

### Standards de code
- Utilisez ESLint pour le linting
- Écrivez des tests pour les nouvelles fonctionnalités
- Suivez les conventions de nommage React
- Documentez les composants complexes

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

**Moussoukoura Diawara**
- Développement du backend et frontend
- Architecture et design de l'application
- Tests et déploiement

## 🔗 Liens utiles

- [Documentation React](https://react.dev/)
- [Documentation Tailwind CSS](https://tailwindcss.com/)
- [Documentation Framer Motion](https://www.framer.com/motion/)
- [Documentation React Router](https://reactrouter.com/)

## 📞 Support

Pour toute question ou problème :
- Ouvrez une issue sur GitHub
- Contactez l'auteur : [votre-email@example.com]

---

**TaskManager** - Transformez votre productivité avec une gestion de tâches moderne et intuitive ! 🚀