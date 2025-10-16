# Event Organizer Dashboard (Vite + React + TypeScript)

A modern, visually striking single-dashboard React app for college events with two modes:

- **Public Mode**: Browse and register for ongoing/upcoming events
- **Organizer Mode**: Create, edit, publish, and manage events (unlocked via pass key)

## Features

- **Premium dark glassmorphism UI** with gradient accents and smooth micro-interactions
- **Responsive grid layout**: 1-col mobile, 2-col tablet, 3-col desktop
- **Event Cards**: image-forward cards with status badges, venue/time, capacity progress, and Register CTA
- **Two-step registration flow** with validation (name, college email, 10-digit phone, student ID)
- **Organizer Panel**: Create/edit events, publish/unpublish toggle, delete drafts, view registrations (placeholder)
- **Mock services layer**: localStorage + setTimeout latency (swappable for real MongoDB API)
- **TypeScript + Tailwind CSS + Headless UI + Lucide icons + dayjs**
- **Unit tests** with Vitest + React Testing Library

## Quick Start

### Windows (PowerShell)

```powershell
npm install
npm run dev
```

Then open [http://localhost:5173/](http://localhost:5173/)

### Scripts

- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run Vitest tests

## Default Passkey

To unlock Organizer mode, click the **Organizer** button in the navbar and enter:

```
letmein
```

## Project Structure

```
src/
├── components/       # UI components (Navbar, EventCard, modals, etc.)
├── pages/            # Dashboard page
├── state/            # EventsContext for global state
├── hooks/            # useModal, useOrganizerMode, useEvents
├── services/         # mockApi.ts (localStorage + setTimeout)
├── utils/            # time.ts, validators.ts
├── theme/            # theme.ts (color tokens, gradients, radii, shadows)
├── mocks/            # events.json (seed data)
├── test/             # Vitest tests
└── styles/           # index.css (Tailwind + glass utilities)
```

## Swap to Real API (MongoDB + Node/Express)

The mock services layer (`src/services/mockApi.ts`) can be replaced with a real API without touching components. Follow these steps:

### 1. Create a new service module

Create `src/services/api.ts` exporting the same functions:

```typescript
export const api = {
  async getEvents(): Promise<Event[]> { /* fetch /api/events */ },
  async createEvent(input: Partial<Event>): Promise<Event> { /* POST /api/events */ },
  async updateEvent(id: string, input: Partial<Event>): Promise<Event> { /* PATCH /api/events/:id */ },
  async publishEvent(id: string, publish: boolean): Promise<Event> { /* POST /api/events/:id/publish */ },
  async deleteEvent(id: string): Promise<boolean> { /* DELETE /api/events/:id */ },
  async registerForEvent(eventId: string, payload: Omit<Registration, 'id' | 'createdAt'>): Promise<Registration> { /* POST /api/events/:id/register */ },
  async exchangePassKey(passKey: string): Promise<OrganizerSession> { /* POST /api/auth/organizer */ }
}
```

### 2. Update imports

Replace all imports of `mockApi` with `api`:

```typescript
// Before
import { mockApi } from '../services/mockApi'

// After
import { api } from '../services/api'
```

Or use an environment-based alias/DI pattern:

```typescript
// src/services/index.ts
import { mockApi } from './mockApi'
import { api } from './api'

export const service = import.meta.env.PROD ? api : mockApi
```

### 3. Ensure identical function signatures

The real API must return Promises with the same shape as `mockApi`. For example:

- `getEvents()` → `Promise<Event[]>`
- `createEvent(input)` → `Promise<Event>`
- `registerForEvent(eventId, payload)` → `Promise<Registration>`

### 4. Backend checklist

- [ ] MongoDB schema for Events and Registrations
- [ ] Node/Express endpoints matching `mockApi` signatures
- [ ] JWT/session auth for organizer pass key validation
- [ ] CORS config for frontend origin
- [ ] Environment variables for DB connection and secrets

### 5. Test

Verify all CRUD operations and registration flow work with the real backend. If function signatures match, **no component changes are needed**.

## Design System

- **Dark theme**: layered surfaces (bg-0, bg-1, bg-2) with subtle gradients and 1px inner borders
- **Color tokens**: primary gradient (indigo→cyan), success (emerald), info (sky), neutral (zinc), magenta accent
- **Typography**: bold display for titles, clean sans for body, tight line-length
- **Motion**: 120–160ms springy hover on cards, gradient button sheen, sliding ink-bar for tabs, fade+scale modals

## Testing

Tests cover:

- `time.ts`: isOngoing, isUpcoming, seatsLeft helpers
- `validators.ts`: name, email, phone, studentId validation
- `EventCard.tsx`: rendering, seats available/full states

Run tests:

```powershell
npm test
```

## License

MIT
