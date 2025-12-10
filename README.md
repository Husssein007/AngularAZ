# ArenaZone Frontend

Application Angular 17 pour la plateforme sport-tech ArenaZone.

## Stack Technique

- **Angular 17** - Standalone Components
- **TailwindCSS** - Styling avec thème dark sport-tech
- **RxJS** - Gestion réactive des données
- **Signals** - État réactif moderne

## Structure

```
src/app/
├── core/
│   ├── services/       # Services HTTP (auth, match, team, player, highlight, news)
│   ├── guards/         # Route guards (auth)
│   └── interceptors/   # HTTP interceptors (JWT)
├── shared/
│   └── components/     # Composants réutilisables (skeleton loaders)
└── features/
    ├── auth/          # Login, Register
    ├── home/          # Page d'accueil
    ├── matches/       # Liste des matchs
    ├── teams/         # Liste et détail équipes
    ├── players/       # Liste et détail joueurs
    ├── highlights/    # Vidéos highlights
    └── news/          # Actualités sportives
```

## Fonctionnalités

### Pages Principales

1. **Home** (`/`)
   - Vue d'ensemble de la plateforme
   - Navigation vers toutes les sections

2. **Matchs** (`/matches`)
   - Matchs du jour / de la semaine
   - Filtres par sport (NBA/Football)
   - Scores en temps réel

3. **Équipes** (`/teams`)
   - Liste des équipes NBA et Football
   - Filtres par sport
   - Logos et informations

4. **Joueurs** (`/players`)
   - Liste des joueurs
   - Recherche par nom
   - Fiches détaillées

5. **Highlights** (`/highlights`)
   - Vidéos des meilleurs moments
   - Filtres par période (jour/semaine/mois)
   - Filtres par sport

6. **News** (`/news`)
   - Actualités sportives
   - Recherche dans les articles
   - Sources multiples (ESPN, NBA.com, BBC)

### Authentification

- **Register** (`/register`) - Création de compte
- **Login** (`/login`) - Connexion
- JWT stocké en localStorage
- Interceptor HTTP pour ajouter le token

## Services Angular

### AuthService
```typescript
register(request: RegisterRequest): Observable<AuthResponse>
login(request: LoginRequest): Observable<AuthResponse>
logout(): void
isAuthenticated(): Signal<boolean>
```

### MatchService
```typescript
getTodayMatches(sport?: string): Observable<Match[]>
getWeekMatches(sport?: string): Observable<Match[]>
```

### TeamService
```typescript
getTeams(sport?: string): Observable<Team[]>
getTeam(id: number): Observable<TeamDetail>
```

### PlayerService
```typescript
getPlayers(teamId?: number, search?: string): Observable<Player[]>
getPlayer(id: number): Observable<PlayerDetail>
```

### HighlightService
```typescript
getHighlights(range: 'day'|'week'|'month', sport?: string): Observable<Highlight[]>
```

### NewsService
```typescript
getNews(leagueId?: number, search?: string): Observable<News[]>
```

## Thème & Design

### Couleurs
- **Primary** : Violet (#8B5CF6)
- **Secondary** : Bleu (#3B82F6)
- **Dark** : #0F172A
- **Dark Lighter** : #1E293B

### Composants Réutilisables

**Glass Card** :
```html
<div class="glass-card p-6">
  <!-- Contenu -->
</div>
```

**Buttons** :
```html
<button class="btn-primary">Action</button>
<button class="btn-secondary">Action</button>
```

**Skeleton Loaders** :
```html
<app-skeleton-card type="player"></app-skeleton-card>
<app-skeleton-card type="team"></app-skeleton-card>
<app-skeleton-card type="highlight"></app-skeleton-card>
```

## Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm start

# Build de production
npm run build
```

## Configuration

### API Backend

L'URL de l'API est configurée dans chaque service :
```typescript
private apiUrl = 'http://localhost:5000/api/...';
```

Pour la production, créez un fichier `environment.ts` :
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://api.arenazone.com'
};
```

## Développement

### Ajouter une nouvelle page

1. Créer le composant :
```bash
ng generate component features/ma-page --standalone
```

2. Ajouter la route dans `app.routes.ts` :
```typescript
{
  path: 'ma-page',
  loadComponent: () => import('./features/ma-page/ma-page.component')
    .then(m => m.MaPageComponent)
}
```

### Ajouter un nouveau service

1. Créer le service :
```bash
ng generate service core/services/mon-service
```

2. Définir les interfaces et méthodes HTTP

## Best Practices

- ✅ Utiliser les Signals pour l'état réactif
- ✅ Standalone components partout
- ✅ Lazy loading des routes
- ✅ Skeleton loaders pendant le chargement
- ✅ Gestion des états vides
- ✅ Gestion des erreurs
- ✅ Debounce sur les recherches (500ms)

## Prochaines Étapes

1. **Favoris** - Système de favoris équipes/joueurs
2. **Profil** - Page profil utilisateur
3. **Stats** - Charts avec ApexCharts
4. **Notifications** - Alertes matchs
5. **PWA** - Application installable
6. **Dark/Light Mode** - Toggle thème
7. **i18n** - Multi-langues

## Ressources

- [Angular Docs](https://angular.dev)
- [TailwindCSS Docs](https://tailwindcss.com)
- [RxJS Docs](https://rxjs.dev)
