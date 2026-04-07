# Rune Fitness ⚡️

**Rune Fitness** est une application mobile de fitness haute performance propulsée par l'intelligence artificielle (**Rune-AI**). Elle permet aux utilisateurs de générer des programmes d'entraînement sur mesure, de suivre leur progression et d'accéder à du contenu premium via un système de paiement sécurisé.

---

## ✨ Fonctionnalités Clés

- 🤖 **Rune-AI** : Un coach personnel intelligent qui construit vos séances selon vos équipements, votre temps et vos objectifs.
- 💳 **Rune Pro (Stripe)** : Accès illimité aux programmes avancés et aux fonctionnalités d'analyse avec une intégration de paiement native.
- 🔐 **Authentification Sécurisée** : Gestion des utilisateurs via **Supabase Auth**.
- 🌍 **Multi-langue (i18n)** : Support complet pour le Français, l'Anglais et l'Espagnol.
- 📊 **Tableau de Bord Dynamique** : Suivi des statistiques hebdomadaires et accès rapide aux entraînements en cours.
- 🎨 **Design Premium** : Interface moderne avec mode sombre, animations fluides et typographie soignée.

---

## 🛠️ Stack Technique

- **Frontend** : React Native / Expo (Typescript)
- **Styling** : Vanilla CSS / StyleSheet
- **Backend (BaaS)** : Supabase
- **Paiements** : Stripe
- **Internationalisation** : react-i18next
- **State Management** : Zustand

---

## 🚀 Démarrage Rapide

### 1. Installation
```bash
npm install
```

### 2. Configuration des variables d'environnement
Créez un fichier `.env` à la racine et configurez vos clés :
```env
EXPO_PUBLIC_SUPABASE_URL=votre_url_supabase
EXPO_PUBLIC_SUPABASE_ANON_KEY=votre_cle_anon
EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY=votre_cle_stripe_test
```

### 3. Lancer l'application
```bash
npx expo start
```

---

## 📂 Structure du Projet

- `/src/features/` : Logique par module (Auth, Dashboard, Rune-AI, Premium).
- `/src/components/` : Composants UI réutilisables.
- `/src/store/` : Gestion de l'état global avec Zustand.
- `/src/services/` : Intégrations API (Supabase, Stripe).
- `/src/i18n/` : Fichiers de traduction JSON.
- `/supabase/functions/` : Edge Functions (Stripe Payment Intent).

---

## 📄 Licence

Propriété de **Rune Fitness**. Tous droits réservés.
