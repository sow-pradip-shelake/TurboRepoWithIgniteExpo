# Turborepo Monorepo

This is a Turborepo monorepo containing:

- **apps/web**: Next.js web application
- **apps/mobile**: React Native mobile app (Ignite + Expo)
- **packages/ui**: Shared UI components library

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 10.2.4

### Installation

```bash
npm install
```

### Development

Run all apps in development mode:

```bash
npm run dev
```

### Build

Build all apps and packages:

```bash
npm run build
```

### Workspace Structure

```
.
├── apps
│   ├── mobileNew       # React Native app with Ignite CLI boilerplate (Expo + React 19)
│   └── web             # Next.js app (React 18)
├── packages
│   └── ui              # Shared UI components (React 18 & 19 compatible)
├── package.json
└── turbo.json
```

## Shared UI Package

The `ui` package contains reusable components that can be imported by both the web and mobile apps:

```typescript
// In web or mobile app
import { Button } from '@repo/ui';
```
