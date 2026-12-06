# LumeGram

LumeGram is an independent Android-first messaging application built with React Native, Expo, TypeScript and Supabase.

> **Project status:** Phase 1 — Foundation. This repository currently contains the initial application scaffold and database foundation. It is not yet a working multi-user messenger, and no APK has been built or tested yet.

## Technology

- Expo SDK 58 / React Native 0.88 / TypeScript
- Expo Router
- Supabase Auth, PostgreSQL, Realtime and Storage (integration is being staged)
- GitHub Actions for Android APK builds

## Getting started

Requirements: Node.js 22.13+, npm, Java 17 and Android SDK for local Android builds.

```bash
npm install
npx expo install --fix
npx expo start
```

To generate the native Android project:

```bash
npx expo prebuild --platform android
cd android
./gradlew assembleDebug
```

The debug APK is generated at `android/app/build/outputs/apk/debug/app-debug.apk`.

## Environment

Copy `.env.example` to `.env` and set the Supabase project URL and publishable/anon key. Never put a Supabase service-role key, database password, signing keystore or private signing credentials in the mobile app or repository.

See [Supabase setup](docs/SUPABASE_SETUP.md), [free-tier constraints](FREE_LIMITS.md), [security policy](SECURITY.md) and [development progress](DEVELOPMENT_PROGRESS.md).

## Project principles

- No paid service is a mandatory dependency.
- Free-tier limits are respected; no quota bypassing.
- Features are marked complete only after implementation and verification.
- No fake messages, fake call connections or decorative security claims.
- LumeGram uses its own branding and does not reuse Telegram's protected assets or source code.

## License

MIT. See [LICENSE](LICENSE).
