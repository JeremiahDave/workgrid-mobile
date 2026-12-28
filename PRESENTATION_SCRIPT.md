# Presentation & Recording Script — WorkGrid Mobile

Use this to record the final video (≤20 min) and to prepare for the Week 18 defense.
Record from the installed APK, starting signed out / fresh install.
Do not show passwords or API keys — use a demo account.

## Recording order & narration

| Time | Section | What to show | Who narrates |
|------|---------|--------------|--------------|
| 00:00 | Title card | Team name, app name, one-line problem it solves, who it is for | Both |
| 00:30 | Intro | Each member states name + the part of the app they built | Each |
| 01:10 | Sign in & validation | Sign in with demo account; show validation messages | Jeremiah Dave R. Lomongo |
| 01:40 | Create account (optional) | Show sign-up mode: name/email/password → new account logs in | Jeremiah Dave R. Lomongo |
| 02:30 | Dashboard & workspace switching | Home tab: completion %, stats, your tasks; switch company workspace | Jeremiah Dave R. Lomongo |
| 04:30 | Task status update | Tasks tab: search, tap a task to advance status; show it updating | Cris Jan L. Amparo |
| 06:00 | Site map status & camera proof | Map tab: tap an area, allow camera, attach photo, advance status; then deny permission and show graceful fallback | Cris Jan L. Amparo |
| 08:30 | Activity records & shared state | Records tab: show the same update appearing after a change on another screen | Cris Jan L. Amparo |
| 10:30 | Loading / empty / error states | Show loading spinner; show empty state; airplane mode → retry → error state | Jeremiah Dave R. Lomongo |
| 12:30 | Persistence | Close and reopen the app; show data still loaded from backend | Jeremiah Dave R. Lomongo |
| 14:00 | Quality & evidence | Run `npm test` and `npm run typecheck` on screen; show performance before/after; show EAS build page | Both |
| 16:00 | Repository | Open GitHub repo, commit history, contributors page; show app = repo code | Both |
| 18:00 | Limitations & next steps | State known limitations and next features; closing title card | Both |

Fill in actual timestamps and presenter names in the README functionality log after recording.

## Functionality log (fill after recording)

| Functionality | Shown at (mm:ss) | Presented by |
|---|---|---|
| Sign in and validation | | |
| Create account | | |
| Dashboard and workspace switching | | |
| Task status update | | |
| Site map status and camera proof | | |
| Activity records and shared state | | |
| Loading, empty, and error states | | |
| Persistence after close/reopen | | |
| Tests, typecheck, EAS build, GitHub | | |

## Defense prep (Week 18)

- **Diagram:** see `DATA_FLOW.md` — be ready to explain how screens, state, data, and device features fit together.
- **Every member** must be able to explain their own part of the code and answer questions accurately (criterion D12).
- **Decisions & trade-offs:** explain why `React.memo` was added, why tabs use conditional rendering instead of a navigation library, and why a shared store was not added yet.

## Quality commands to run on screen

```
npm test
npm run typecheck
npm run build:preview
```

## Known limitations

- All UI logic in `App.tsx` (not yet split per-screen).
- No Context/Redux/Zustand store — shared data is fetched per screen and refreshed.
- No dedicated navigation library; tabs are conditional rendering.
- Cleartext HTTP enabled on Android for local API; use HTTPS in production.
