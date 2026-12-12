# EventSpot — Event Venue Booking Platform

EventSpot is a React client for discovering event venues, submitting booking requests, and managing venues and bookings. It serves three roles: **customers**, **venue owners**, and **administrators**. The application is English-only.

## Technology Stack

- React 18 and Vite
- React Router
- Tailwind CSS
- Axios for API communication
- React Hook Form and Yup for forms and validation
- i18next / react-i18next to keep all shared copy in one English file
- Framer Motion and Lucide React for motion and icons

## Getting Started

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`.

## Configuration

| Variable | Purpose | Default |
| --- | --- | --- |
| `VITE_API_URL` | Base URL of the EventSpot backend API | `http://localhost:5000/api` |

Create a `.env` file in the project root to override it. Do not commit secrets. This repository contains the client only; the backend is not included and is not modified.

Before launch, update the placeholder phone number and confirm the email address in `src/constants/siteConfig.js`. The Terms & Conditions and Privacy Policy (`src/pages/Terms.jsx`, `src/pages/Privacy.jsx`) describe the client's current behaviour and should be reviewed against the backend and by legal counsel.

## Project Structure

```text
src/
├── components/
│   ├── animation/     # Motion wrappers and animated shared UI
│   ├── booking/       # Booking calendar, form, and booking dialogs
│   ├── common/        # Toasts, loaders, confirmation dialogs, stat cards
│   ├── layout/        # Navbar, Footer, route guards
│   ├── legal/         # LegalPage layout shared by Terms and Privacy
│   ├── map/           # Venue location map
│   ├── translation/   # i18n setup and en.json (all shared copy)
│   └── venue/         # Venue cards, filters, reviews, menus
├── constants/         # siteConfig.js: brand and contact details
├── context/           # Authentication and theme state
├── pages/             # Route-level pages (admin, auth, owner, user)
└── utils/             # API client, validation, filtering, appLoader
```

## Initial Loader

The loader is defined once in `index.html` so it appears before JavaScript runs. `src/utils/appLoader.js` updates and removes it, and `AppReadyGate` in `src/App.jsx` removes it after React mounts and the saved session is restored. If the app does not start, the loader shows a message and a Reload button instead of spinning indefinitely. It respects reduced-motion preferences and is not shown again during navigation.

## Editing Content

- Shared UI copy: `src/components/translation/en.json`
- Contact and brand details: `src/constants/siteConfig.js`
- Legal documents: `src/pages/Terms.jsx` and `src/pages/Privacy.jsx` (update `legalLastUpdated` in `siteConfig.js` when they change)
