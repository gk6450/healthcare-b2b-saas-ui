# MedHub - Healthcare B2B SaaS Platform

A modern, responsive healthcare platform built with React, TypeScript, and a micro-frontend modular architecture. This application demonstrates enterprise-grade frontend development with authentication, analytics dashboards, patient management, and real-time notifications.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + Vite 8 |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 + shadcn/ui |
| State Management | Zustand v5 |
| Authentication | Firebase Authentication (Email/Password) |
| Charts | Recharts v3 |
| Animations | Motion (Framer Motion) |
| Icons | Lucide React |
| Routing | React Router v7 |
| Notifications | Service Worker + Web Notifications API |

## Architecture

This project follows a **Modular Monorepo** architecture that simulates micro-frontend boundaries:

```
src/
├── app/              # App shell: routing, providers, entry point
├── modules/          # Feature modules (micro-frontend boundaries)
│   ├── auth/         # Authentication module
│   ├── dashboard/    # Dashboard module
│   ├── analytics/    # Analytics module
│   └── patients/     # Patient management module
├── shared/           # Shared layer (components, hooks, stores, services)
│   ├── components/   # UI primitives (shadcn/ui) + layout + common
│   ├── hooks/        # Custom React hooks
│   ├── stores/       # Zustand state stores
│   ├── services/     # Firebase, notifications, mock API
│   ├── types/        # TypeScript type definitions
│   └── utils/        # Utility functions
└── data/             # Mock data (patients, analytics, notifications)
```

Each module:
- Has its own `components/`, `pages/`, and `index.ts` barrel file
- Only imports from `shared/` — never from other modules
- Is lazy-loaded via `React.lazy()` for code splitting
- Could be extracted into a separate package without changes

## Features

### Core Features
- **Authentication**: Firebase email/password login with validation, error handling, and session persistence
- **Dashboard**: Real-time stats, weekly visit chart, recent activity feed, quick actions
- **Analytics**: Patient trends (Area), department distribution (Pie), revenue (Bar), appointments (Line)
- **Patient Management**: Grid/List view toggle, search, department/status filters, vitals display
- **Notifications**: Service Worker registration, push notification support, in-app notification center

### Additional Features
- **Micro-frontend architecture**: Modular boundaries with lazy loading
- **Reusable component design**: shadcn/ui primitives + custom shared components
- **Performance optimizations**: Code splitting, React.memo, debounced search, skeleton loading
- **Clean folder structure**: Scalable, enterprise-grade organization
- **Dark/Light mode**: System-aware with manual toggle and localStorage persistence

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+
- Firebase project with Email/Password auth enabled

### Installation

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Add your Firebase config to .env (see below)
```

### Environment Variables

Create a `.env` file from `.env.example` with your Firebase credentials:

```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

## State Management

Zustand stores are organized by domain:

| Store | Purpose |
|-------|---------|
| `authStore` | User authentication state, loading, errors |
| `patientStore` | Patient data, view mode, search/filter state |
| `notificationStore` | In-app notifications, unread count |
| `themeStore` | Dark/light mode with localStorage persistence |

## Design System

Healthcare-themed color palette:
- **Primary (Blue)**: Trust, professionalism — `#1E40AF` / `#3B82F6`
- **Secondary (Teal)**: Health, vitality — `#0D9488` / `#2DD4BF`
- **Accent (Red)**: Alerts, critical items — `#DC2626` / `#FB7185`
- Full dark mode support with accessible contrast ratios

## Performance

- Route-level code splitting with `React.lazy()`
- `React.memo()` on list/grid items
- Debounced search (300ms)
- Skeleton loading states
- Error Boundaries per module
- Service Worker for offline caching
