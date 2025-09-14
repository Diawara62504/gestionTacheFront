# Guide de Déploiement - TaskManager

Ce guide vous explique comment déployer l'application TaskManager sur différentes plateformes.

## 🚀 Déploiement sur Vercel

### Méthode 1 : Déploiement automatique via GitHub

1. **Préparer le repository**
   ```bash
   git add .
   git commit -m "Préparation pour le déploiement"
   git push origin main
   ```

2. **Connecter à Vercel**
   - Allez sur [vercel.com](https://vercel.com)
   - Connectez votre compte GitHub
   - Cliquez sur "New Project"
   - Sélectionnez votre repository TaskManager
   - Vercel détectera automatiquement que c'est un projet Vite

3. **Configuration**
   - **Framework Preset** : Vite
   - **Build Command** : `npm run build`
   - **Output Directory** : `dist`
   - **Install Command** : `npm install`

4. **Variables d'environnement** (optionnel)
   - `VITE_API_URL` : `https://gestiont-ches.onrender.com`

5. **Déployer**
   - Cliquez sur "Deploy"
   - Vercel construira et déploiera automatiquement

### Méthode 2 : Déploiement via CLI

1. **Installer Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Se connecter**
   ```bash
   vercel login
   ```

3. **Déployer**
   ```bash
   vercel
   ```

4. **Déploiement en production**
   ```bash
   vercel --prod
   ```

## 🌐 Déploiement sur Netlify

### Méthode 1 : Déploiement automatique via GitHub

1. **Préparer le repository**
   ```bash
   git add .
   git commit -m "Préparation pour le déploiement"
   git push origin main
   ```

2. **Connecter à Netlify**
   - Allez sur [netlify.com](https://netlify.com)
   - Connectez votre compte GitHub
   - Cliquez sur "New site from Git"
   - Sélectionnez votre repository TaskManager

3. **Configuration**
   - **Build command** : `npm run build`
   - **Publish directory** : `dist`
   - **Node version** : `18`

4. **Variables d'environnement** (optionnel)
   - `VITE_API_URL` : `https://gestiont-ches.onrender.com`

5. **Déployer**
   - Cliquez sur "Deploy site"
   - Netlify construira et déploiera automatiquement

### Méthode 2 : Déploiement via CLI

1. **Installer Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Se connecter**
   ```bash
   netlify login
   ```

3. **Build le projet**
   ```bash
   npm run build
   ```

4. **Déployer**
   ```bash
   netlify deploy --prod --dir=dist
   ```

## 📱 Déploiement sur GitHub Pages

1. **Installer gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Ajouter les scripts dans package.json**
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Configurer le base dans vite.config.js**
   ```javascript
   export default {
     base: '/nom-de-votre-repo/',
     // ... autres configurations
   }
   ```

4. **Déployer**
   ```bash
   npm run deploy
   ```

## 🔧 Configuration avancée

### Variables d'environnement

Créez un fichier `.env` à la racine du projet :

```env
VITE_API_URL=https://gestiont-ches.onrender.com
VITE_APP_NAME=TaskManager
VITE_APP_VERSION=1.0.0
```

### Optimisations de build

1. **Vérifier la taille du bundle**
   ```bash
   npm run build
   npx vite-bundle-analyzer dist
   ```

2. **Optimiser les images**
   - Utilisez des formats modernes (WebP, AVIF)
   - Compressez les images
   - Utilisez des tailles appropriées

3. **Code splitting**
   - Utilisez `React.lazy()` pour le lazy loading
   - Divisez le code en chunks plus petits

### Monitoring et Analytics

1. **Vercel Analytics**
   ```bash
   npm install @vercel/analytics
   ```

2. **Google Analytics**
   ```bash
   npm install gtag
   ```

## 🐛 Résolution de problèmes

### Erreurs courantes

1. **Build échoue**
   - Vérifiez que toutes les dépendances sont installées
   - Vérifiez la version de Node.js (18+)
   - Vérifiez les erreurs de linting

2. **404 sur les routes**
   - Vérifiez la configuration des redirects
   - Assurez-vous que le routing est configuré correctement

3. **API non accessible**
   - Vérifiez l'URL de l'API
   - Vérifiez les CORS du backend
   - Vérifiez les variables d'environnement

### Logs et debugging

1. **Vercel**
   - Allez dans le dashboard Vercel
   - Cliquez sur votre projet
   - Allez dans l'onglet "Functions" pour voir les logs

2. **Netlify**
   - Allez dans le dashboard Netlify
   - Cliquez sur votre site
   - Allez dans l'onglet "Functions" pour voir les logs

## 📊 Performance

### Métriques importantes

1. **Core Web Vitals**
   - LCP (Largest Contentful Paint) < 2.5s
   - FID (First Input Delay) < 100ms
   - CLS (Cumulative Layout Shift) < 0.1

2. **Lighthouse Score**
   - Performance > 90
   - Accessibility > 90
   - Best Practices > 90
   - SEO > 90

### Optimisations

1. **Images**
   - Utilisez des formats modernes
   - Implémentez le lazy loading
   - Optimisez les tailles

2. **Code**
   - Minifiez le JavaScript et CSS
   - Utilisez le code splitting
   - Implémentez le caching

## 🔄 CI/CD

### GitHub Actions

Créez `.github/workflows/deploy.yml` :

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    - name: Install dependencies
      run: npm install
    - name: Run tests
      run: npm test
    - name: Build
      run: npm run build
    - name: Deploy to Vercel
      uses: amondnet/vercel-action@v20
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
        vercel-org-id: ${{ secrets.ORG_ID }}
        vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## 📝 Checklist de déploiement

- [ ] Tests passent localement
- [ ] Build fonctionne sans erreurs
- [ ] Variables d'environnement configurées
- [ ] URL de l'API correcte
- [ ] CORS configuré sur le backend
- [ ] Redirections configurées pour SPA
- [ ] Monitoring configuré
- [ ] Documentation mise à jour

## 🎉 Félicitations !

Votre application TaskManager est maintenant déployée et accessible au monde entier ! 🚀

N'oubliez pas de :
- Tester toutes les fonctionnalités en production
- Surveiller les performances
- Mettre à jour la documentation
- Partager le lien avec vos utilisateurs
