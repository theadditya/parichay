# ShotcutCrew Mobile

Native React app built with Expo and React Native.

## Requirements

- Node.js 20.19.4 or newer
- Expo Go for device testing, or Android Studio / Xcode for emulators

## Setup

```bash
cd apps/mobile
npm install
cp .env.example .env
```

Fill `.env` with the same public Supabase values used by the web app:

```bash
EXPO_PUBLIC_SUPABASE_URL=...
EXPO_PUBLIC_SUPABASE_ANON_KEY=...
EXPO_PUBLIC_API_BASE_URL=http://localhost:3000
```

`EXPO_PUBLIC_API_BASE_URL` should point to the hosted Next.js app in production,
because Razorpay and server-only logic should stay on the backend.

## Run

```bash
npm run start
npm run android
npm run ios
```

The initial app includes native tabs for Home, Search, Book, Work, and Account,
plus a Supabase client module ready for auth and data screens.
