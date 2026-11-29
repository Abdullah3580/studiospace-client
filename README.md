# 🎬 StudioSpace

Peer-to-peer marketplace for booking creative studios by the hour.
**Live site:** your-live-link-here

## Features
- Home with auto-playing hero slider, featured studios (MongoDB `.limit(6)`) and category shortcuts
- Explore, search, filter and sort studios; dynamic details page with booking modal
- Full CRUD for studio listings with confirmation modals and toast feedback
- Bookings with status badges, cancel for pending slots and double-booking prevention
- BetterAuth (email + Google), JWT in HTTPOnly cookies, protected routes and light/dark theme

## Tech stack
Next.js (App Router), Tailwind CSS, BetterAuth, MongoDB, Express.js, JWT, react-hot-toast

## Local setup
1. `npm install`, copy `.env.example` to `.env.local` and fill the values
2. Start the server repo (`npm start`), then run `npm run dev`
3. Open http://localhost:3000

## Examiner test credentials
- Email: examiner@example.com
- Password: Examiner123

## Getting Started

1. Run `npm install`
2. Copy `.env.example` to `.env` and fill in the values
3. Run `npm start`

## Environment Variables
- MONGODB_URI
- JWT_SECRET
- CLIENT_URL
- PORT
