# Data Flow — WorkGrid Mobile

## Components / screens

- `App.tsx` — root: auth state (token + user), sign-in/sign-up mode, company list, active company, current tab, tasks/tiles/records data, refresh state.
- `src/components/TaskRow.tsx` — memoized task row (display only + onPress).
- `src/components/Empty.tsx` — memoized empty-state placeholder.
- `src/domain.ts` — pure helpers: status cycling, completion %, title filtering, date formatting.

## Screens (tabs)

- Home — overview counts + completion % + up to 4 tasks.
- Map — site-map tiles (work areas) with status and optional photo.
- Tasks — full task list with search.
- Records — recent activity/records.

## Auth flow

- **Sign up:** `POST /api/auth/register` with `{displayName, email, password}` → returns 201 + user (no token).
- **Sign in:** `POST /api/auth/login` with `{email, password}` → returns `{mobileToken, user}`.
- On either success, store `wg_token` (mobileToken) and `wg_user` (user) in AsyncStorage.
- All data requests send `Authorization: Bearer <token>`.

## Data flow

1. **Sign in / sign up**
   - Auth screen → submit → register (if signup) → login → store token + user → render authenticated shell.
   - On mount: read `wg_token` + `wg_user` from AsyncStorage to restore session.

2. **Load workspace**
   - `GET /companies` → list companies; set active company.
   - `GET /companies/{id}/overview`, `/tasks`, `/site-map-tiles`, `/records` in parallel.
   - Data stored in state (`overview`, `tasks`, `tiles`, `records`); UI renders from state.

3. **Update a task**
   - Tap task → `nextTaskStatus(status)` → `PATCH /tasks/{id}/status` with new status + Bearer token.
   - On success, `load()` refetches all data → UI updates (shared state stays in sync).

4. **Update a site-map tile (with optional photo)**
   - Tap tile → request camera permission (`requestCameraPermissionsAsync`).
   - If denied: show alert with "Update without photo" option (still calls tile-status API).
   - If allowed: `launchCameraAsync({base64:true})` → image base64.
   - `POST /companies/{id}/tile-statuses` with updates + optional `photo`.
   - On success, `load()` refetches → tile status and records reflect the update.

5. **Records / activity**
   - Records returned from `GET /companies/{id}/records` and rendered in the Records tab.
   - Any successful write (task or tile) triggers a refetch, so the record appears.

6. **Error / loading / empty**
   - `busy` shows loading spinner on Home.
   - Empty data shows `Empty` component.
   - API errors raise an Alert (error state); `call()` throws on non-2xx.

## Device features

- Camera via `expo-image-picker` (permission requested at moment of use; denial handled gracefully).
- No location/notification/storage features currently.

## Security

- Bearer token sent on every request via `Authorization` header.
- Token + user persisted in AsyncStorage; cleared on sign-out.
- API URL from `EXPO_PUBLIC_API_URL` env (not committed); `.env.example` provided.
- No secrets in repository. Android allows cleartext HTTP for local API; use HTTPS in production.
