# Passport

A country discovery and travel wishlist app built with **Expo**, **React Native** and
**TypeScript (strict mode)** for **IN3210 Mobile Applications Development, Assignment 2**.
Index 234133X: **Travel & Countries** domain with the **Share & deep link** twist.

Users sign in, browse the countries of the world, read about each one with photos of well-known
places, keep a list of favourites, share a country as a link that opens it in the app, and
convert between currencies.

---

## Features

- **Authentication:** welcome, login and register screens with `react-hook-form` and `zod`
  validation, password visibility toggle, error messages and session restore at launch.
- **Discovery:** country cards with flag, capital and region, search, pull-to-refresh, loading,
  empty and retryable error states. Two columns on screens 600 wide or more.
- **Details:** loads its own data from the country code only; swipeable place photos (tap a place
  name to read about it), flag, capital, region, population, area, languages, currencies and
  time zones.
- **Favourites:** heart on cards and Details, floating-hearts animation, search, and saved across
  restarts.
- **Share & deep link (twist):** share `passport://country/<code>`; opening it shows that
  country, after login if signed out.
- **Dark mode (bonus):** a switch on Profile that is remembered after restart.
- **Currency converter (extra):** any currency to any other, searchable by country, currency name
  or code.

---

## Tech stack

- **Framework:** Expo (SDK 58), React Native 0.88, React 19, TypeScript (`strict: true`)
- **Navigation:** React Navigation (`native-stack`, `bottom-tabs`)
- **State and networking:** Redux Toolkit, RTK Query, `react-redux`, AsyncStorage
- **Security and deep linking:** `expo-secure-store`, `expo-linking`
- **Forms and validation:** `react-hook-form`, `zod`, `@hookform/resolvers`
- **UI:** `@expo/vector-icons` (Feather icons), `expo-image`, `react-native-safe-area-context`,
  React Native `Animated`
- **Quality:** Jest (`jest-expo`), ESLint (`eslint-config-expo`), Prettier

---

## Prerequisites and setup

- Node.js 22 or newer and `npm`
- An Android emulator or phone. Expo Go is enough to try the app; a full build is needed for
  `passport://` links.

```bash
git clone https://github.com/muzny100/Passport.git
cd Passport
npm install
npx expo start            # scan the QR code with Expo Go
```

For the full build (needs Android Studio with the SDK):

```bash
npx expo run:android
```

### Demo login

Tap **Try the demo account**, or sign in with this public DummyJSON test user:

- **Username:** `michaelw`
- **Password:** `michaelwpass`

> **Note:** DummyJSON only simulates registration (`POST /users/add`). New accounts are not saved
> on the server, so they cannot sign in.

---

## Architecture overview

### Folder structure

```text
src/
  core/            store.ts, hooks.ts, navigation/ (root, auth stack, tabs, linking, types)
  features/
    auth/          DummyJSON API, slice, thunks, secure storage, schemas, screens
    countries/     API, mappers, types, place photos, card, Home and Details screens
    favourites/    slice, storage, heart button, screen
    currency/      rates API, conversion logic, converter screen
    profile/       Profile screen
  shared/
    theme/         design tokens, light and dark themes, theme slice
    components/    Button, TextField, SearchBar, StateView, backgrounds and others
    utils/         error messages
```

### Data flow

```mermaid
flowchart LR
  UI["Screens and components"] --> Hooks["Typed Redux hooks and RTK Query hooks"]
  Hooks --> RTK["RTK Query (auth, countries, rates)"]
  Hooks --> Slices["Slices (auth, favourites, theme)"]
  RTK --> APIs["DummyJSON, countries.dev, Exchange Rate API"]
  Slices --> Listener["Listener middleware"] --> Async["AsyncStorage (favourites, dark mode)"]
  Slices --> Secure["expo-secure-store (token and user)"]
```

---

## State management, storage and deep linking

### State management choice

- **RTK Query** handles all API requests, caching, loading and error flags and refetching
  without hand-written thunks.
- **Redux slices** hold local state: `auth`, `favourites` and `theme`.
- **Thunks** handle sign-in, sign-out and restoring the session.

### Secure token storage

- The token is saved with the user profile in `expo-secure-store` (Android Keystore or iOS
  Keychain), never in AsyncStorage.
- At launch the session is restored and the token checked. Only a rejected token signs the user
  out, so being offline does not. Logout deletes the entry and clears the auth cache.

### Favourites persistence

A listener middleware writes favourites to AsyncStorage when they change. A small summary of each
country is stored, so the list appears straight after a restart. Favourites belong to the device,
not to an account.

### Share and deep link twist

- `app.json` declares the `passport` scheme, and `src/core/navigation/linking.ts` maps
  `country/:countryCode` to Details, with the country list underneath so Back works.
- A link opened while signed out is kept until the user signs in.
- A code that does not exist shows a "Country not found" screen instead of crashing.
- Expo Go cannot open custom schemes, so its `exp://.../--/country/<code>` form is accepted too.

Test it on the installed app:

```bash
adb shell am start -a android.intent.action.VIEW -d "passport://country/JPN"
```

Or in Expo Go:

```bash
adb shell am start -a android.intent.action.VIEW -d "exp://127.0.0.1:8081/--/country/JPN" host.exp.exponent
```

### APIs

| API | Used for |
|---|---|
| [DummyJSON](https://dummyjson.com) | Login and simulated registration |
| [countries.dev](https://countries.dev) | Country data |
| [flagcdn.com](https://flagcdn.com) | Flag images |
| [Wikipedia](https://en.wikipedia.org) | Place photos, listed in `scripts/places.txt` |
| [Exchange Rate API](https://www.exchangerate-api.com) | Currency rates |

REST Countries' free `v3.1` API has been shut down and its replacement needs an API key, so the
app uses countries.dev, which needs none.

---

## Testing and verification

```bash
npm test            # Jest: auth schemas and slice, favourites, theme, mappers, currency, links
npm run lint
npm run typecheck
```

---

## Building an APK

```bash
npx expo prebuild --platform android
cd android && ./gradlew app:assembleRelease
```

The file is written to `android/app/build/outputs/apk/release/app-release.apk`.

---

## Screenshots

### Light theme

| Welcome | Login | Register | Home | Details |
|---|---|---|---|---|
| <img src="docs/screenshots/light/01-welcome.png" width="160"> | <img src="docs/screenshots/light/02-login.png" width="160"> | <img src="docs/screenshots/light/03-register.png" width="160"> | <img src="docs/screenshots/light/04-home.png" width="160"> | <img src="docs/screenshots/light/05-details.png" width="160"> |

| Favourites | Twist: share | Currency | Currency search | Profile |
|---|---|---|---|---|
| <img src="docs/screenshots/light/06-favourites.png" width="160"> | <img src="docs/screenshots/light/07-share.png" width="160"> | <img src="docs/screenshots/light/08-currency.png" width="160"> | <img src="docs/screenshots/light/09-currency-search.png" width="160"> | <img src="docs/screenshots/light/10-profile.png" width="160"> |

### Dark theme

| Welcome | Login | Register | Home | Details |
|---|---|---|---|---|
| <img src="docs/screenshots/dark/01-welcome.png" width="160"> | <img src="docs/screenshots/dark/02-login.png" width="160"> | <img src="docs/screenshots/dark/03-register.png" width="160"> | <img src="docs/screenshots/dark/04-home.png" width="160"> | <img src="docs/screenshots/dark/05-details.png" width="160"> |

| Favourites | Twist: share | Currency | Currency search | Profile |
|---|---|---|---|---|
| <img src="docs/screenshots/dark/06-favourites.png" width="160"> | <img src="docs/screenshots/dark/07-share.png" width="160"> | <img src="docs/screenshots/dark/08-currency.png" width="160"> | <img src="docs/screenshots/dark/09-currency-search.png" width="160"> | <img src="docs/screenshots/dark/10-profile.png" width="160"> |

---

## Key decisions

- **Why RTK Query instead of hand-written thunks?**
  - Most of the async work here is fetching data: login, the country list, one country and the
    currency rates. With thunks, each of these would need its own loading, success and error
    reducers. RTK Query gives `isLoading`, `error` and `refetch` directly, which drive the loading
    screens and the Retry buttons. It also caches the country list, so the currency tab reuses it
    without a second download. Plain slices are kept for what does not come from a server: the
    session, favourites and the theme.

- **Why a feature-based folder structure?**
  - Each feature (`auth`, `countries`, `favourites`, `currency`, `profile`) keeps its screens,
    API, state and tests together. A change to one feature stays in one folder. Only things used
    by several features, such as the theme, buttons and state views, go in `shared/`.

- **How does the share and deep link twist work from end to end?**
  - Share on the Details screen builds `passport://country/<code>` and opens the system share
    sheet. `app.json` declares the `passport` scheme, and the React Navigation linking config maps
    `country/:countryCode` to Details with the list underneath, so Back works. Details receives
    only the code and loads the country itself, so it works the same from the list, favourites or
    a link. If nobody is signed in, the link is remembered and opened after login. An unknown code
    shows "Country not found".

- **Why is the token in secure storage but favourites in AsyncStorage?**
  - The token is sensitive, so it goes in `expo-secure-store`, which is backed by the Android
    Keystore and the iOS Keychain. The brief does not accept AsyncStorage for tokens. Favourites
    and the dark mode choice are not sensitive and only need to survive a restart, so
    AsyncStorage is enough.

- **Why countries.dev instead of REST Countries?**
  - REST Countries' free API has been shut down and its replacement needs a key that would have
    to be shipped inside the app. countries.dev needs no key and returns the same kind of data.
    The response is converted in one mapper file, so changing the source again would not touch
    the screens.

- **Why Expo?**
  - Expo Go allowed quick testing on an emulator without a native build, which mattered on a slow
    connection. The trade-off is that `passport://` links only work in a full build, so one was
    made to test the twist.

---

## Credits

Photos come from Wikipedia and Wikimedia Commons; each place name in the app links to its
article. The visual style was inspired by the Figma Community files
[Travel App (light and dark)](https://www.figma.com/community/file/1484012685207013182) and
[Traveling Mobile Apps](https://www.figma.com/community/file/1485538108202922752). The screens
and the logo were made for this project.
