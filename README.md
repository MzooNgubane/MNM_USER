# MNM — Commuter App (React Native / Expo)

A commuter-facing **mobile UI prototype** for MNM, a concept for South African minibus-taxi transport. It explores how people could discover taxi ranks, join queues, request a pickup, plan trips and follow a journey from a single app.

> **Status:** navigable prototype with sample data. This repository currently does **not** implement live authentication, GPS tracking, payments, bookings or a working backend connection. The backend is a separate repository.

## Features and screens

- **Onboarding:** splash, phone number, OTP and profile setup screens
- **Taxi ranks:** rank discovery, rank details, queue position and boarding flows
- **Commuter rides:** destination search, taxi matching, driver arrival, in-trip and trip-completion screens
- **Trip planning:** scheduled rides and fetch-to-rank flows
- **History:** previous trips, receipts, lost-and-found
- **Profile and support:** emergency contacts, payment-method screens, settings, help centre, reports and chat
- **Navigation:** nested stack navigators and Home, History and Profile tabs

The interfaces currently use hard-coded sample ranks, drivers and queue information. They show the intended commuter experience rather than production transport data.

## Tech stack

- React Native and Expo SDK 54
- JavaScript and React
- React Navigation (native-stack and bottom tabs)
- Expo Vector Icons

## Run locally

Install Node.js and the Expo tooling for your device or emulator:

```bash
git clone https://github.com/MzooNgubane/MNM_USER.git
cd MNM_USER
npm install
npm start
```

You can also use `npm run android`, `npm run ios` or `npm run web`, where supported by your development environment.

## Structure

```text
App.js               Application entry
AppNavigation.js     Navigation and screen flows
Screens/             Authentication, ranks, rides, history and support
constants/theme.js   Shared visual styles
assets/              Icons and images
```

## Related project

**[Taxi Rank Dispatch Backend](https://github.com/MzooNgubane/express-postgres-taxi-dispatch-backend)** — a separate Node.js / Express API for taxi-rank queues and commuter operations, using PostgreSQL, Redis and Socket.IO.

The next engineering step is to replace the mock screens' sample data with authenticated API calls and live backend state. This frontend repository is not presented as an integrated, production-ready service.

## What I'm exploring

Minibus taxis work differently from conventional ride-hailing: queues at ranks, shared seat capacity, scheduled departures and along-route pickups all matter. MNM is an exploration of how to model those real-world commuter journeys in usable software.
