# DECISIONS.md — WorkGrid Mobile

## Architecture
- **Framework:** React Native with Expo SDK 58, TypeScript strict mode.
- **Entry:** `index.ts` registers `App` as the root component.
- **App shell:** `App.tsx` holds auth state (token + user in AsyncStorage), loads company data from the REST API, and renders four tabs: Home, Map, Tasks, Records.
- **Components (extracted for reuse & performance):**
  - `src/components/TaskRow.tsx` — memoized (`React.memo`) task list item. Re-renders only when its `task` or `onPress` props change, avoiding wasted renders when the FlatList refreshes.
  - `src/components/Empty.tsx` — memoized empty-state placeholder.
- **Domain logic:** `src/domain.ts` — pure, testable workflow helpers (status cycling, completion percent, title filtering) with no React dependency.
- **State:** Local React state in `App.tsx`; shared data (tasks, tiles, records, companies) loaded from the API and kept in sync on refresh. No Context/Redux/Zustand yet — screen-local state is sufficient for the current scope, but a shared store should be added before adding cross-screen shared state.

## Data & API
- Base URL: `EXPO_PUBLIC_API_URL` env var (`.env.example` provided; never commit real keys).
- All mutating endpoints require a Bearer token stored in AsyncStorage (`wg_token`, `wg_user`).
- `call()` helper wraps `fetch` with JSON headers, auth, and centralized error handling.

## Device features
- Camera via `expo-image-picker`; permission requested at moment of use (`requestCameraPermissionsAsync`), denial handled gracefully (user can still update status without a photo).

## Performance optimization
- `TaskRow` wrapped in `React.memo` with a `displayName`. Before/after: list re-renders no longer rebuild every row when the parent refreshes; only changed rows re-render. Evidence to capture in the final recording: render count with `React.Profiler` / console timestamps before and after adding `React.memo`.

## Security
- No secrets in the repository; API URL lives in env vars with `.env.example`.
- Sign-in required before any data screen; sign-out clears AsyncStorage.

## Testing
- `npm test` — Jest (`jest-expo`) runs domain helper tests (`__tests__/domain.test.ts`) and component tests (`__tests__/TaskRow.test.tsx`).
- `npm run typecheck` — `tsc --noEmit` with `strict: true`.

## Build
- EAS Build configured (`eas.json`, `app.json`); `npm run build:preview` builds an internal Android APK. Requires an Expo account and `eas build` setup.

## Trade-offs
- All UI logic currently lives in `App.tsx`; extracting per-screen components would improve `Code Quality` (architecture) but was deferred to keep the first build shipping.
- No dedicated navigation library; tabs are implemented as conditional rendering with a bottom nav bar. Typed routes are not used.
