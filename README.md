# alimonia-expo-old 🥦

[![Expo](https://img.shields.io/badge/Platform-Expo%20%2F%20React%20Native-000020?logo=expo&logoColor=white)](https://expo.dev)
[![License](https://img.shields.io/badge/License-MIT-blue)](https://github.com/temmiland/alimonia-expo-old/blob/main/license.md)
[![GitHub stars](https://img.shields.io/github/stars/temmiland/alimonia-expo-old?style=social)](https://github.com/temmiland/alimonia-expo-old/stargazers)

**alimonia-expo-old** was an early cross-platform attempt to bring the idea of *alimonia* to life, built with **Expo / React Native**.
It followed the first native prototype, [**alimonia-ios**](https://github.com/temmiland/alimonia-ios), and explored a shared iOS, Android, and web codebase for creating personalized nutrition plans and organizing grocery shopping.

Development was later discontinued in favor of a rebuilt cross-platform version: [**alimonia-expo**](https://github.com/temmiland/alimonia-expo), the current and actively developed app.

## Documentation

Further documentation can be found in the [Wiki section](https://github.com/temmiland/alimonia-expo-old/wiki) of this repository.

## Features

- Recipe book screen with a masonry-style card layout
- Shopping list screen (early prototype)
- Add-recipe modal flow
- Dark-mode UI with a personalized, time-based greeting
- Localization for English and German (`i18n-js`)

## Tech Stack

- [Expo](https://expo.dev) SDK 57 · React Native 0.86 · React 19 (New Architecture)
- TypeScript
- [React Navigation](https://reactnavigation.org) 7 (bottom tabs + native stack)
- [Redux Toolkit](https://redux-toolkit.js.org) for state management
- [styled-components](https://styled-components.com)

> ℹ️ **Note:** The dependency stack was upgraded from the original Expo SDK 46 to **SDK 57** solely to keep this prototype buildable and runnable on current systems (recent iOS, Xcode and Node versions). This is **not** a resumption of development — alimonia-expo-old remains historical documentation of an early iteration.

## Requirements

- Node.js 20+
- [Expo CLI](https://docs.expo.dev/more/expo-cli/)
- Expo Go app or a development build (iOS / Android)

## Getting Started

```bash
# Install dependencies
npm install

# Start the Expo dev server
npm start

# Or launch directly on a platform
npm run ios
npm run android
npm run web
```

## Status

🚧 **Not actively developed**
Development has moved to [**alimonia-expo**](https://github.com/temmiland/alimonia-expo).

## Related

- [alimonia-ios Repository](https://github.com/temmiland/alimonia-ios) — the first native iOS prototype
- [alimonia-expo Repository](https://github.com/temmiland/alimonia-expo) — the current, actively developed app

## License

alimonia-expo-old is licensed under the MIT License.
See [LICENSE.md](https://github.com/temmiland/alimonia-expo-old/blob/main/LICENSE.md) for more information.
