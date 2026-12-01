# CoupleSpark
App for couples helps you maintain closeness and excitement in your relationship. Play card games with intriguing questions and answers, receive reminders about important moments, plan dates, and discover new ideas for spending quality time together. Make your relationship even stronger and more vibrant!

## Status (24.11.2026)
Early prototype. Working today: sign-in with Google (Firebase Auth), an onboarding flow, the **Conversation cards** screen (swipe or tap "Next"; three decks: General 277, Intimate 86, Mixed 363 questions), light/dark theme switch in the menu, and a "glass" UI. There is no database or partner pairing yet. The other tabs (Calendar, Wishlist, Chat, Mood) are placeholders.

Details of what is done and how it works: see `PROGRESS.md` and the "Стан реалізації" note in Obsidian. Plans live in `PLAN.md` / `DECISIONS.md` (synced via Syncthing, not tracked in git).

## Tech stack
React Native 0.88 + Expo SDK 58 (Expo Router, React Compiler), TypeScript (strict), React Native Firebase 27 (Auth), Google Sign-In, Reanimated 4, Gesture Handler 3, expo-blur, react-native-svg.

## Firebase setup (one-time)
The app will not build until you add your own Firebase config (the files are git-ignored).
1. In the Firebase console create a project and add an **Android** and an **iOS** app, both with id `com.chetvernia.couplespark`.
2. Android: add the SHA-1 of your signing key. The Expo debug keystore is `5E:8F:16:06:2E:A3:CD:2C:4A:0D:54:78:76:BA:A6:F3:8C:AB:F6:25`; add a release key's SHA-1 separately.
3. Authentication -> Sign-in method -> enable **Google**.
4. Download `google-services.json` and `GoogleService-Info.plist` (after steps 2-3) into `apps/mobile/`.
5. `cp apps/mobile/.env.example apps/mobile/.env` and set `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` to the `client_id` with `client_type` 3 from `google-services.json`.
6. From `apps/mobile`: `npx expo prebuild --clean`, then run the app (uninstall any older dev build first).

## Getting started
```bash
npm install
npm run start     # Expo dev server
npm run ios       # local iOS dev build (needs Xcode)
npm run android   # local Android dev build
npm run lint
```
Native modules require a development build (`expo run:*`), not Expo Go.

## Project structure
```
.
├── apps/
│   └── mobile/                  # Expo app (@couplespark/mobile)
│       ├── src/
│       │   ├── app/             # Expo Router routes: login, onboarding, index (cards), menu, _layout
│       │   ├── auth/            # AuthProvider / useAuth
│       │   ├── onboarding/      # onboarding-done flag (AsyncStorage)
│       │   ├── services/        # auth.ts (Firebase + Google Sign-In)
│       │   ├── components/      # swipe deck, question card, glass UI, tab bar, icons
│       │   ├── data/            # decks.ts + questions/{regular,intimate}.json
│       │   ├── hooks/           # use-fitted-font-size
│       │   ├── theme/           # palettes, fonts, ThemeProvider
│       │   └── utils/           # shuffle
│       ├── assets/              # images, icon sources (icon-src/*.svg)
│       ├── scripts/             # render-icons.sh (SVG -> PNG app icons)
│       └── app.json
├── packages/                    # shared packages (not created yet)
├── PLAN.md / DECISIONS.md / PROGRESS.md   # project plans (Syncthing, not in git)
└── package.json                 # npm workspaces
```
