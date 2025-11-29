# Genuka Mobile

<p align="center">
  <img src="screenshots/dashboard.png" alt="Genuka Dashboard" width="250"/>
</p>

<p align="center">
  <strong>Application mobile moderne de gestion e-commerce construite avec React Native & Expo</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React_Native-0.81.5-61DAFB?logo=react" alt="React Native"/>
  <img src="https://img.shields.io/badge/Expo-SDK_54-000020?logo=expo" alt="Expo"/>
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Laravel-Backend-FF2D20?logo=laravel" alt="Laravel"/>
  <img src="https://img.shields.io/badge/Architecture-Clean_Architecture-green" alt="Architecture"/>
</p>

---

## Apercu

Genuka Mobile est une application complète de gestion commerciale qui permet aux entrepreneurs et propriétaires d'entreprises de gérer leurs opérations e-commerce en déplacement. Construite avec des technologies modernes et les meilleures pratiques, elle offre une expérience fluide pour la gestion des produits, commandes, clients et analyses de ventes.

## Captures d'écran

<p align="center">
  <img src="screenshots/login.png" alt="Connexion" width="200"/>
  <img src="screenshots/register-step1.png" alt="Inscription Étape 1" width="200"/>
  <img src="screenshots/register-step2.png" alt="Inscription Étape 2" width="200"/>
</p>

<p align="center">
  <img src="screenshots/dashboard.png" alt="Tableau de bord" width="200"/>
  <img src="screenshots/orders.png" alt="Commandes" width="200"/>
  <img src="screenshots/settings.png" alt="Paramètres" width="200"/>
</p>

## Stack Technique

### Frontend (Mobile)
| Technologie | Version | Utilisation |
|-------------|---------|-------------|
| React Native | 0.81.5 | Framework mobile cross-platform |
| Expo SDK | 54 | Plateforme de développement (New Architecture) |
| TypeScript | 5.8 | JavaScript typé |
| Expo Router | v4 | Navigation basée sur les fichiers |
| **Zustand** | Latest | **Gestion d'état côté client** |
| **TanStack Query** | v5 | **Gestion d'état serveur & cache** |

### Backend (API)
| Technologie | Utilisation |
|-------------|-------------|
| Laravel 11 | Framework PHP |
| Laravel Sanctum | Authentification par token API |
| MySQL/PostgreSQL | Base de données |

## Architecture

Ce projet suit les principes de la **Clean Architecture** pour la maintenabilité et la scalabilité :

```
src/
├── core/
│   └── entities/          # Entités métier (User, Product, Order, Customer, Collection)
├── data/
│   ├── api/               # Client API et endpoints
│   │   ├── client.ts      # Client HTTP avec headers d'auth
│   │   ├── authApi.ts     # Endpoints d'authentification
│   │   ├── productsApi.ts # CRUD Produits
│   │   ├── customersApi.ts# CRUD Clients
│   │   ├── ordersApi.ts   # CRUD Commandes
│   │   └── collectionsApi.ts
│   ├── hooks/             # Hooks TanStack Query
│   │   ├── useProducts.ts
│   │   ├── useCustomers.ts
│   │   ├── useOrders.ts
│   │   └── useCollections.ts
│   └── stores/            # Stores Zustand
│       ├── useAuthStore.ts
│       ├── useProductStore.ts
│       └── ...
├── presentation/
│   └── components/        # Composants UI réutilisables
└── shared/
    └── constants/         # Couleurs, polices, configuration
```

## Fonctionnalités

### Authentification (Full-Stack)
- **Inscription multi-étapes** avec infos personnelles & business
- **Connexion sécurisée** avec authentification token Laravel Sanctum
- **Gestion automatique des tokens** dans le client API
- **Routes protégées** avec guards d'authentification

### Tableau de bord
- Analytiques de ventes en temps réel
- Statistiques de commandes avec comparaisons hebdomadaires
- Accès rapide aux métriques clés
- Speed Dial FAB pour actions rapides

### Gestion des Commandes
- Visualisation et filtrage des commandes
- Aperçu des ventes par période
- Statistiques des produits vendus

### Gestion des Clients
- Liste des clients avec recherche
- Création et gestion des profils clients
- Capacités de filtrage et tri

### Paramètres
- Gestion des produits
- Organisation des collections
- Configuration des livraisons
- Support multi-langues (EN/FR)

## Gestion d'État

### **Zustand** - État Client
Utilisé pour l'état local de l'application qui ne nécessite pas de synchronisation serveur :

```typescript
// useAuthStore.ts
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
}
```

**Cas d'utilisation :**
- État d'authentification (user, token, isAuthenticated)
- État UI (modals, filtres, sélections)
- Préférences app (langue, thème)

### **TanStack Query (React Query)** - État Serveur
Utilisé pour les données provenant du serveur avec cache intelligent :

```typescript
// useProducts.ts
export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: () => productsApi.getAll(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useCreateProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: productsApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
};
```

**Cas d'utilisation :**
- Produits, Commandes, Clients, Collections
- Cache automatique et refetch en arrière-plan
- Mises à jour optimistes pour les mutations

## API Backend (Laravel)

### Endpoints d'Authentification

```php
// Routes publiques
POST /api/auth/register    # Inscription utilisateur
POST /api/auth/login       # Authentification
POST /api/auth/refresh     # Rafraîchir le token

// Routes protégées (nécessite Bearer token)
POST /api/auth/logout      # Déconnexion
GET  /api/auth/me          # Obtenir l'utilisateur courant
```

### Exemples Requête/Réponse

**Inscription :**
```json
// Requête
POST /api/auth/register
{
  "first_name": "Jean",
  "last_name": "Dupont",
  "email": "jean@example.com",
  "phone": "+237699999999",
  "password": "motdepasse123",
  "password_confirmation": "motdepasse123"
}

// Réponse
{
  "user": {
    "id": 1,
    "first_name": "Jean",
    "last_name": "Dupont",
    "email": "jean@example.com",
    "phone": "+237699999999",
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:30:00Z"
  },
  "token": "1|abc123..."
}
```

### Endpoints Ressources

| Endpoint | Méthode | Description |
|----------|---------|-------------|
| `/api/products` | GET/POST/PUT/DELETE | CRUD Produits |
| `/api/customers` | GET/POST/PUT/DELETE | CRUD Clients |
| `/api/orders` | GET/POST/PUT/DELETE | CRUD Commandes |
| `/api/collections` | GET/POST/PUT/DELETE | CRUD Collections |

## Démarrage

### Prérequis
- Node.js 18+
- npm ou yarn
- Expo CLI
- Simulateur iOS (Mac) ou Émulateur Android
- Backend Laravel en cours d'exécution (pour l'API)

### Installation

```bash
# Cloner le repository
git clone https://github.com/votrenom/genuka-mobile.git

# Naviguer vers le projet
cd genuka-mobile

# Installer les dépendances
npm install

# Configurer l'environnement
cp .env.example .env
# Éditer .env avec votre URL API
# EXPO_PUBLIC_API_URL=http://votre-api-url/api

# Démarrer le serveur de développement
npm start
```

### Lancer l'App

```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## Structure du Projet

```
GenukaMobileTS/
├── app/                    # Écrans Expo Router
│   ├── (tabs)/             # Écrans de navigation par onglets
│   │   ├── _layout.tsx     # Configuration des onglets
│   │   ├── index.tsx       # Tableau de bord
│   │   ├── orders.tsx      # Commandes
│   │   ├── pos.tsx         # Point de Vente
│   │   └── settings.tsx    # Menu Paramètres
│   ├── _layout.tsx         # Layout racine avec providers
│   ├── login.tsx           # Écran de connexion
│   ├── register.tsx        # Inscription multi-étapes
│   └── onboarding.tsx      # Flux d'onboarding
├── src/
│   ├── core/entities/      # Interfaces TypeScript
│   ├── data/
│   │   ├── api/            # Couche API
│   │   ├── hooks/          # Hooks TanStack Query
│   │   └── stores/         # Stores Zustand
│   └── presentation/
│       └── components/     # Composants UI
├── screenshots/            # Captures d'écran
└── package.json
```

## Design System

### Couleurs
| Nom | Hex | Utilisation |
|-----|-----|-------------|
| Primary | `#F59E0B` | Boutons, accents |
| Secondary | `#1F2937` | Texte, en-têtes |
| Success | `#10B981` | Stats positives |
| Info | `#3B82F6` | Liens, boutons info |
| Background | `#FFFFFF` | Fonds d'écran |
| Surface | `#F9FAFB` | Cartes, inputs |

### Bibliothèque de Composants
- `GenukaButton` - Variantes primary/secondary/outline avec état de chargement
- `GenukaInput` - Input texte avec label et validation
- `GenukaCard` - Conteneur carte avec élévation
- `PhoneInput` - Input téléphone international avec sélecteur de pays
- `GenukaSelect` - Sélecteur dropdown
- `GenukaCheckbox` - Checkbox avec label
- `GenukaTextArea` - Input texte multi-lignes
- `SpeedDialFAB` - Bouton d'action flottant avec menu extensible
- `HeaderNav` - En-tête de navigation avec avatar

## Variables d'Environnement

```env
# Configuration API
EXPO_PUBLIC_API_URL=http://127.0.0.1:8000/api

# Optionnel
EXPO_PUBLIC_APP_NAME=Genuka
EXPO_PUBLIC_APP_VERSION=2.2.77
```

## Contribution

1. Forker le repository
2. Créer votre branche feature (`git checkout -b feature/super-feature`)
3. Commiter vos changements (`git commit -m 'Ajout super feature'`)
4. Pusher la branche (`git push origin feature/super-feature`)
5. Ouvrir une Pull Request

## Licence

Ce projet est un logiciel propriétaire appartenant à Genuka.

---

<p align="center">
  Construit avec passion par <strong>Pessidjo Germann</strong>
</p>
