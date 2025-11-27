# Instructions de développement - Application Secret Santa

## Vue d'ensemble du projet
Application Secret Santa développée avec Next.js 16, TypeScript, et MongoDB (Mongoose). L'objectif est de permettre l'organisation de tirages au sort Secret Santa entre groupes de personnes.

## Stack technique
- **Framework**: Next.js 16 (App Router)
- **Langage**: TypeScript (strict mode)
- **Base de données**: MongoDB avec Mongoose
- **Styling**: Tailwind CSS 4
- **Hébergement**: Vercel (recommandé)

## Architecture et conventions

### Structure des dossiers
```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   ├── (auth)/            # Routes d'authentification
│   └── (dashboard)/       # Routes principales de l'app
├── components/            # Composants React réutilisables
│   ├── ui/               # Composants UI de base
│   └── features/         # Composants métier
├── lib/                  # Code utilitaire
│   ├── db/              # Configuration MongoDB/Mongoose
│   ├── models/          # Modèles Mongoose
│   └── utils/           # Fonctions utilitaires
└── types/               # Types TypeScript
```

### Conventions de code
- **Nommage**: 
  - Composants React: PascalCase (`SecretSantaGroup.tsx`)
  - Fichiers utilitaires: camelCase (`generatePairs.ts`)
  - API Routes: kebab-case (`secret-santa.ts`)
  - Constantes: UPPER_SNAKE_CASE

- **TypeScript**:
  - Utiliser des interfaces pour les objets de données
  - Utiliser des types pour les unions et intersections
  - Éviter `any`, privilégier `unknown` si nécessaire
  - Définir les types de retour des fonctions explicitement
  - **OBLIGATOIRE**: Utiliser strictement `===` et `!==` (jamais `==` ou `!=`)
  - **OBLIGATOIRE**: Vérifier explicitement les valeurs nullables avec `=== null` ou `!== null`
  - **OBLIGATOIRE**: Utiliser le mot-clé `type` pour tous les imports de types:
    ```ts
    import type MyDefaultType from 'mytypefile'
    import type { MyType } from 'anothertypefile'
    import aClass, { type aType } from 'a-module'
    import { aFunction, type aInterface } from 'another-module'
    ```

- **Composants**:
  - Privilégier les Server Components par défaut
  - Utiliser `"use client"` uniquement quand nécessaire (interactivité, hooks)
  - Extraire la logique complexe dans des hooks custom
  - Toujours typer les props avec TypeScript

## Modèles de données

### Group (Groupe Secret Santa)
```typescript
{
  _id: ObjectId
  name: string              // Nom du groupe
  description?: string      // Description optionnelle
  adminEmail: string        // Email de l'administrateur
  createdAt: Date
  updatedAt: Date
  status: 'pending' | 'drawn' | 'closed'
  drawDate?: Date          // Date du tirage
  revealDate?: Date        // Date de révélation
}
```

### Participant
```typescript
{
  _id: ObjectId
  groupId: ObjectId        // Référence au groupe
  name: string             // Nom du participant
  email: string            // Email du participant
  wishlist?: string[]      // Liste de souhaits (fonctionnalité future)
  secretSantaId?: ObjectId // ID du participant qu'il doit gâter
  createdAt: Date
}
```

### Draw (Tirage)
```typescript
{
  _id: ObjectId
  groupId: ObjectId
  pairs: [{
    giver: ObjectId       // Participant qui offre
    receiver: ObjectId    // Participant qui reçoit
  }]
  drawnAt: Date
}
```

## Fonctionnalités principales

### Phase 1 - MVP
1. **Création de groupe**
   - Formulaire avec nom, description, email admin
   - Génération d'un lien unique pour rejoindre

2. **Gestion des participants**
   - Ajouter des participants (nom + email)
   - Supprimer des participants (avant tirage uniquement)
   - Liste des participants

3. **Tirage au sort**
   - Algorithme garantissant qu'on ne se tire pas soi-même
   - Génération de paires valides
   - Envoi d'emails à chaque participant avec son assignation
   - Impossibilité de refaire un tirage une fois effectué

4. **Clôture et révélation**
   - Action manuelle de l'admin pour clôturer
   - Affichage de toutes les paires après clôture
   - Historique des groupes

### Phase 2 - Améliorations futures
- Wishlists pour chaque participant
- Contraintes personnalisées (exclusions de paires)
- Notifications par email automatiques
- Chat anonyme entre Santa et destinataire
- Authentification utilisateur complète

## Règles de développement

### Base de données
- Utiliser Mongoose pour tous les accès à MongoDB
- Définir les schémas avec validation stricte
- Créer des index sur les champs fréquemment recherchés
- Utiliser les transactions pour les opérations critiques (tirage)

### API Routes et Server Actions
- **OBLIGATOIRE**: Utiliser les Server Actions Next.js avec `'use server'` au lieu de fetch manuel côté client
- Les Server Actions doivent être dans des fichiers séparés (par convention dans `src/actions/`)
- Valider toutes les entrées utilisateur (utiliser Zod pour la validation)
- Retourner des codes HTTP appropriés (200, 201, 400, 404, 500) pour les API Routes
- Structure de réponse standardisée pour les actions:
  ```typescript
  { success: true, data: ... }
  { success: false, error: "message" }
  ```

### Sécurité
- Ne jamais exposer les paires avant la clôture
- Valider l'ownership (seul l'admin peut modifier)
- Sanitizer toutes les entrées utilisateur
- Utiliser des variables d'environnement pour les secrets
- Rate limiting sur les endpoints sensibles

### UI/UX et State Management
- Design responsive (mobile-first)
- États de chargement clairs
- Messages d'erreur explicites et en français
- Confirmations pour les actions destructives
- Feedback visuel pour toutes les actions
- **OBLIGATOIRE**: Utiliser React Context pour la gestion de l'état utilisateur
- **OBLIGATOIRE**: Stocker uniquement le token JWT dans localStorage (pas les données utilisateur)
- Récupérer les données utilisateur depuis l'API avec le token
- **Accessibilité**: Assurer un bon contraste pour la lisibilité (texte noir/gris foncé sur fond clair)

### Performance
- Utiliser les Server Components pour le rendu initial
- Optimiser les requêtes avec select/projection
- Pagination pour les listes longues
- Mise en cache appropriée

## Algorithme de tirage

L'algorithme doit garantir:
1. Chaque personne donne à exactement une personne
2. Chaque personne reçoit d'exactement une personne
3. Personne ne se tire soi-même
4. Le graphe forme un cycle (optionnel mais recommandé)

Approche recommandée: shuffle aléatoire + validation des contraintes avec retry.

## Variables d'environnement
```
MONGODB_URI=mongodb://...
MONGODB_DB=secret-santa
RESEND_API_KEY=...        # Pour l'envoi d'emails (phase 2)
NEXTAUTH_SECRET=...       # Pour l'auth (phase 2)
NEXTAUTH_URL=...
```

## Commandes utiles
```bash
npm run dev          # Démarrer en développement
npm run build        # Build de production
npm run start        # Démarrer en production
```

## Principes généraux
- **Code lisible > Code clever**: Privilégier la clarté
- **Type safety**: Tout doit être typé correctement
- **Feedback utilisateur**: Toujours informer l'utilisateur de l'état
- **Langue**: Interface en français, code en anglais
- **Progressive enhancement**: Fonctionnalités de base d'abord
- **Tests**: Tester les fonctions critiques (tirage, validation)

## Prochaines étapes immédiates
1. Configurer MongoDB et Mongoose
2. Créer les modèles de données
3. Implémenter la création de groupe
4. Implémenter l'ajout de participants
5. Implémenter l'algorithme de tirage
6. Créer les interfaces utilisateur

---

**Note**: Ces instructions peuvent être modifiées et affinées au fur et à mesure du développement pour s'adapter aux besoins spécifiques du projet.