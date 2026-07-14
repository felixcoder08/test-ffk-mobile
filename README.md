# FFK Mobile Instagram

Application mobile React Native (Expo) : login reproduisant l'interface Instagram, feed d'images Unsplash avec scroll infini, et likes persistants par utilisateur stockés en base SQLite locale.

## Prérequis

- Node.js 20 ou plus
- L'app Expo Go sur un téléphone, ou un émulateur Android/iOS
- Une Access Key Unsplash (créer une application sur https://unsplash.com/oauth/applications)

## Installation et lancement

```bash
npm install

cp .env.example .env
# renseigner EXPO_PUBLIC_UNSPLASH_ACCESS_KEY

npx expo start
```

Scanner le QR code avec Expo Go, ou lancer `npm run android` / `npm run ios` sur un émulateur.

## Comptes de test

| Identifiant | Mot de passe | Résultat |
|---|---|---|
| muser1 | mpassword1 | connexion ok |
| muser2 | mpassword2 | connexion ok |
| muser3 | mpassword3 | compte bloqué |
| autre | autre | identifiants invalides |

## Fonctionnement

- Écran de login fidèle à la maquette : logo script, champs avec oeil pour afficher le mot de passe, bouton Log in désactivé tant que les champs sont vides, messages d'erreur du sujet affichés sous le formulaire.
- Après connexion, redirection directe vers le feed. La session est conservée (AsyncStorage), l'app rouvre sur le feed.
- Feed type Instagram : en-tête auteur, image, rangée d'actions, compteur de likes, légende. Les données viennent de l'endpoint /photos d'Unsplash trié par popularité.
- Scroll infini avec TanStack Query et FlatList (onEndReached), pull-to-refresh, indicateur de chargement en pied de liste, écran d'erreur avec bouton réessayer.
- Les likes sont écrits dans une base SQLite locale (expo-sqlite), table (username, photo_id) : chaque compte retrouve ses likes d'une session à l'autre sans voir ceux des autres.
- Images affichées avec expo-image : placeholder blurhash fourni par Unsplash, transitions douces, cache disque.

## Choix techniques

- Expo plutôt que React Native CLI : installation et lancement immédiats pour l'évaluation, pas de configuration native à la main.
- expo-router : deux écrans (login, feed) protégés par une redirection selon la session, les fichiers de route ne font que composer les écrans des features.
- Structure par features (auth, feed, likes) : chaque domaine regroupe son état, ses accès données et ses composants.
- SQLite plutôt que AsyncStorage pour les likes : vraie base locale, requêtes par utilisateur, écrit de façon synchrone donc pas d'état incohérent.
- La clé Unsplash est chargée depuis .env (non versionné). Une variable EXPO_PUBLIC_ finit dans le bundle de l'app : acceptable pour un test, en production ces appels passeraient par un backend.
- Police Grand Hotel (Google Fonts) pour le logo, proche de la typographie Instagram.

## Scripts

```bash
npx expo start    # serveur de dev
npm run android   # émulateur android
npm run ios       # simulateur ios (macOS)
npm run lint      # eslint
```
