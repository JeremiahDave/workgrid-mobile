# DECISIONS.md — WorkGrid Mobile

## Architecture
- **Framework:** React Native with Expo SDK 58, TypeScript strict mode.
- **Entry:** `index.ts` registers `App` as the root component.
- **App shell:** `App.tsx` holds auth state (token + user in AsyncStorage), loads company data from the REST API, and renders four tabs: Home, Map, Tasks, Records. Auth screen supports both sign-in and sign-up.
- **Components (extracted for reuse & performance):**
  - `src/components/TaskRow.tsx` — memoized (`React.memo`) task list item. Re-renders only when its `task` or `onPress` props change.
  - `src/components/Empty.tsx` — memoized empty-state placeholder.
- **Domain logic:** `src/domain.ts` — pure, testable helpers (status cycling, completion percent, title filtering, date formatting) with no React dependency.
- **State:** Local React state in `App.tsx`; shared data loaded from the API and kept in sync on refresh. No Context/Redux/Zustand yet — screen-local state is sufficient for the current scope.

## Data & API
- Base URL: `EXPO_PUBLIC_API_URL` env var (`.env.example` provided; never commit real keys).
- `call()` helper wraps `fetch` with JSON headers, auth, and centralized error handling.
- Auth: `POST /auth/register` (name/email/password, 201 + user) then `POST /auth/login` to obtain a mobile Bearer token. Token stored in `AsyncStorage` (`wg_token`, `wg_user`).

## Device features
- Camera via `expo-image-picker`; permission requested at moment of use, denial handled gracefully (user can still update status without a photo).

## Performance optimization
- `TaskRow` wrapped in `React.memo` with a `displayName`. Before/after: list re-renders no longer rebuild every row when the parent refreshes; only changed rows re-render. Evidence to capture in the final recording with `React.Profiler` / console timestamps.

## Security
- No secrets in the repository; API URL lives in env vars with `.env.example`.
- Sign-in required before any data screen; sign-out clears AsyncStorage.
- Android builds allow cleartext HTTP (`usesCleartextTraffic: true`) for local API during development; deploy over HTTPS for production.

## Testing
- `npm test` — Jest (`jest-expo`) runs domain helper tests (`__tests__/domain.test.ts`) and component tests (`__tests__/TaskRow.test.tsx`).
- `npm run typecheck` — `tsc --noEmit` with `strict: true`.

## Build
- EAS Build configured (`eas.json`, `app.json`); `npm run build:preview` builds an internal Android APK. Requires an Expo account and `eas build` setup.

## Trade-offs
- All UI logic currently lives in `App.tsx`; extracting per-screen components would improve architecture but was deferred to keep the first build shipping.
- No dedicated navigation library; tabs are conditional rendering with a bottom nav bar.
- No shared store; fetch-and-refresh keeps screens in sync for the current scope.
