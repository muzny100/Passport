# Passport

A React Native discovery app for exploring countries and planning a travel wishlist.
IN3210 Assignment 2, index 234133X: **Travel & Countries** domain with the **Share & deep link** twist.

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

## Features

- Register and log in with validation; the token is kept in the Android Keystore / iOS Keychain
- Country cards with search, loading, error with retry, empty state and pull-to-refresh
- Details screen that loads its own data from the country code, with swipeable photos of
  well-known places (tap a place name to read about it)
- Photo welcome screen and frosted-glass cards
- Favourites with search, saved across restarts, with a floating-hearts animation
- Share a country as a `passport://country/<code>` link that opens its details screen
- Dark mode that is remembered (bonus)
- Currency converter, searchable by country, currency name or code

## Setup

You need Node 20 or newer and, for Android, Android Studio with an emulator.

```bash
npm install
npx expo start --android      # run in Expo Go
npx expo run:android          # full build: needed for passport:// links
```

To sign in, tap **Try the demo account**. DummyJSON only simulates registration, so a newly
created account cannot sign in.

### Testing the deep link

In the installed app:

```bash
adb shell am start -a android.intent.action.VIEW -d "passport://country/JPN"
```

In Expo Go, which cannot open custom schemes:

```bash
adb shell am start -a android.intent.action.VIEW -d "exp://127.0.0.1:8081/--/country/JPN" host.exp.exponent
```

### Checks

```bash
npm run lint
npm run typecheck
npm test
```

## Architecture

```
src/
  core/        store, typed hooks, navigation and deep-link setup
  features/
    auth/        API, slice, secure storage, validation, screens
    countries/   API, mappers, list and details screens
    favourites/  slice, storage, heart button, screen
    currency/    rates API, conversion logic, converter screen
    profile/     user details, dark mode switch, log out
  shared/      theme tokens, reusable components, utilities
```

Screens read state through hooks, API calls live in the `*Api.ts` files, and pure logic
(mappers, validation, conversion) is kept apart so that it can be tested.

Navigation: signed-out users get a stack (Login, Register). Signed-in users get bottom tabs
(Home, Favourites, Currency, Profile), where Home and Favourites are stacks that lead to Details.
Route params are typed in `src/core/navigation/types.ts`.

## State management

Redux Toolkit. **RTK Query** handles server data because it provides loading and error state,
caching and refetching without hand-written thunks. **Slices** hold client state (session,
favourites, theme). Short thunks handle sign-in, sign-out and restoring the session, and a
listener middleware saves favourites and the theme when they change.

| Data | Where it is stored |
|---|---|
| Auth token and user | `expo-secure-store` (Keystore / Keychain) |
| Favourites and dark mode | AsyncStorage |
| Country data and rates | RTK Query cache, in memory |

## APIs

| API | Used for |
|---|---|
| [DummyJSON](https://dummyjson.com) | Login and simulated registration |
| [countries.dev](https://countries.dev) | Country data |
| [flagcdn.com](https://flagcdn.com) | Flag images |
| [Wikipedia](https://en.wikipedia.org) | Photos of places, chosen in `scripts/places.txt` |
| [Exchange Rate API](https://www.exchangerate-api.com) | Currency rates |

**Why not REST Countries?** Its free `v3.1` API has been shut down and now answers with a
"deprecated" error, and the replacement needs an API key. countries.dev is free, needs no key
and returns the same kind of data.

## Credits

Photos come from Wikipedia and Wikimedia Commons; each place name in the app links to its
article. The visual style was inspired by the Figma Community files
[Travel App (light and dark)](https://www.figma.com/community/file/1484012685207013182) and
[Traveling Mobile Apps](https://www.figma.com/community/file/1485538108202922752). The screens
and the logo were made for this project.

## Key decisions

_Draft: to be rewritten in my own words before submission._

1. **RTK Query for server data.** It gives every screen the same loading, error and retry
   behaviour, and caches the country list so the currency tab can reuse it.
2. **Folders by feature.** Everything about one feature sits together; only reusable code goes
   in `shared`.
3. **Details takes only a country code.** The same screen then works from the list, from
   favourites and from a deep link.
4. **How the twist works.** Share builds `passport://country/<code>`. React Navigation maps that
   path to the details screen with the list underneath, so Back works. A link opened while signed
   out is kept until the user signs in.
