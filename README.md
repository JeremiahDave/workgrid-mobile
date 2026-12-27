# WorkGrid Mobile

React Native app built with Expo. It uses the existing WorkGrid API and PostgreSQL data.

## Run on a phone or emulator

1. Start the WorkGrid backend from `../server` with `npm run dev`.
2. Copy `.env.example` to `.env` and set `EXPO_PUBLIC_API_URL` to the backend address reachable from the device. Android emulator uses `http://10.0.2.2:3000/api`; a physical phone needs the computer's LAN IP and both devices on the same network.
3. Run `npm install`, then `npm start`. Scan the Expo QR code or select an emulator.

## Quality commands

- `npm test` runs the workflow helper tests.
- `npm run typecheck` checks TypeScript.
- `npm run build:preview` creates an internal Android APK with EAS Build. The command requires an Expo account and EAS project setup.

## Main user flows

- Sign in with an existing WorkGrid account.
- Switch between company workspaces when the account belongs to more than one.
- Review live counts, assigned tasks, and recent activity.
- Advance assigned task status.
- Update a site map panel from Not done → Some done → All done; attach a camera photo as proof of the status update.
- Refresh data from the API. Loading, empty, validation, permission-denied, and server-error states are visible in the app.

## Team task & contribution records

| Member | Assigned task | Agreed date | Merged date | Evidence (commit / PR) |
|---|---|---|---|---|
| Jeremiah Dave R. Lomongo (Leader) | App shell, API integration, device camera, README | Week 15 | Week 16 | `App.tsx`, `README.md` |
| Cris Jan L. Amparo | Memoized TaskRow + Empty components; component tests | Week 16 | Week 16 | `src/components/TaskRow.tsx`, `src/components/Empty.tsx`, `__tests__/TaskRow.test.tsx` |
| Cris Jan L. Amparo | Domain helpers + domain tests | Week 15 | Week 15 | `src/domain.ts`, `__tests__/domain.test.ts` |

Update this table as work is completed; the group leader uses it plus GitHub contributor history when rating members on Form B.

## How to contribute (for team members)

1. Make sure git is set up and remote origin points to the team repo:
   ```
   git remote -v
   git remote set-url origin https://github.com/<your-user>/workgrid-mobile.git
   ```
2. Create a feature branch:
   ```
   git checkout -b feature/<short-description>
   ```
3. Make your changes, then commit under **your own** GitHub account:
   ```
   git add .
   git commit -m "feat: <short description>"
   ```
4. Push the branch and open a PR:
   ```
   git push -u origin feature/<short-description>
   ```
5. Review and merge the PR on GitHub. Each member must have their own commits visible in the contributor history (Insights → Contributors) to evidence their work on Form B.

## Final recording checklist

Record from the installed APK, starting signed out. Demonstrate sign in, validation, all four tabs, task and panel updates, the same update appearing in records, photo permission allowed and denied, one loading/empty/error state, and persistence after closing and reopening. Run the test and type-check commands on screen. Show a measured before/after performance optimization, EAS build page, GitHub contributors and commit history, then explain limitations and next steps. Keep the final video at or below 20 minutes and add the timestamp/member functionality log to the root README and video description before submitting.

| Functionality | Shown at (mm:ss) | Presented by |
| --- | --- | --- |
| Sign in and validation | TBD | TBD |
| Dashboard and workspace switching | TBD | TBD |
| Site map status and camera proof | TBD | TBD |
| Task status update | TBD | TBD |
| Activity records and persistence | TBD | TBD |
| Loading, empty, and error states | TBD | TBD |
