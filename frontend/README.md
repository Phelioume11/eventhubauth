# EventHub - frontend

Feature "Gestion des utilisateurs" : inscription, connexion et page profil.

React 19 + TypeScript (Vite), Redux Toolkit, Material UI, React Router, Vitest + Testing Library.

## Lancer

```
npm install
npm run dev
```

Compte de démo : `valentin@eventhub.fr` / `Eventhub2026!`

## Tests

```
npm run test:run
```

## Architecture

```
src/modules/
  app/        App (singleton), AppWrapper, Layout
  store/      store Redux, dependencies (gateways injectées)
  testing/    createTestStore, renderWithStore
  auth/
    core/     model, gateways (interfaces), usecases (thunks), auth.slice, password-rules
    infra/    InMemoryAuthGateway, HttpAuthGateway
    react/    pages, components, hooks
    tests/
  profile/
    core/     gateways, usecases, profile.slice
    infra/    InMemoryProfileGateway, HttpProfileGateway
    react/    pages, components, hooks
    tests/
```

Pas encore de back-end : `app/main.ts` utilise les gateways en mémoire. Pour brancher l'API, il suffit de remplacer `InMemoryAuthGateway` / `InMemoryProfileGateway` par `HttpAuthGateway` / `HttpProfileGateway` dans `setupDependencies()`.
