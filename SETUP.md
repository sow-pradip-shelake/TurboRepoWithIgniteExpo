# Turborepo Monorepo Setup Guide

## 🎉 What's Been Created

Your Turborepo monorepo is now set up with:

### 📦 Packages

- **`packages/ui`** - Shared UI component library with TypeScript
  - Separate exports for web (`@repo/ui`) and native (`@repo/ui/native`)
  - Button component with multiple variants (primary, secondary, outline)
  - **Compatible with React 18.2+ and React 19+**

### 📱 Apps

- **`apps/web`** - Next.js 14 app with TypeScript and Tailwind CSS (React 18)
- **`apps/mobileNew`** - React Native app with **Ignite CLI boilerplate** and Expo (React 19)

## 🚀 Getting Started

### 1. Install Dependencies

From the root directory:

```bash
npm install
```

This will install all dependencies for all workspaces.

### 2. Build the Shared UI Package

Before running the apps, build the shared UI package:

```bash
cd packages/ui
npm run build
```

Or from the root:

```bash
npm run build
```

### 3. Run the Apps

#### Web App (Next.js)

```bash
cd apps/web
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

#### Mobile App (Ignite + Expo)

```bash
cd apps/mobileNew
npm run dev
```

Then:

- Press `i` for iOS Simulator (Mac only)
- Press `a` for Android Emulator
- Press `w` for Web browser
- Scan QR code with Expo Go app on your phone

**Note:** The mobile app uses Ignite CLI boilerplate with full demo components and screens.

### 4. Development Workflow

From the root directory, you can run all apps simultaneously:

```bash
npm run dev
```

This will start:

- UI package in watch mode
- Web app dev server
- Mobile app Expo dev server

## 📂 Project Structure

```
turborepo-monorepo/
├── apps/
│   ├── mobileNew/          # Ignite React Native + Expo app
│   │   ├── app/            # Ignite app structure
│   │   │   ├── components/ # Pre-built Ignite components
│   │   │   ├── screens/    # App screens including SharedUIDemo
│   │   │   ├── navigators/ # Navigation setup
│   │   │   ├── theme/      # Theme configuration
│   │   │   └── app.tsx     # Main app component
│   │   ├── assets/
│   │   ├── app.json
│   │   ├── babel.config.js
│   │   ├── metro.config.js # Configured for monorepo
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── web/                # Next.js app
│       ├── src/
│       │   └── app/
│       │       ├── layout.tsx
│       │       ├── page.tsx    # Home page with Button examples
│       │       └── globals.css
│       ├── next.config.js      # Configured to transpile @repo/ui
│       ├── tailwind.config.js
│       ├── package.json
│       └── tsconfig.json
│
├── packages/
│   └── ui/                 # Shared UI components
│       ├── src/
│       │   ├── web/
│       │   │   └── Button.tsx    # Web Button (React DOM)
│       │   ├── native/
│       │   │   ├── index.ts
│       │   │   └── Button.tsx    # Native Button (React Native)
│       │   └── index.ts          # Web exports
│       ├── package.json
│       └── tsconfig.json
│
├── package.json            # Root package.json with workspaces
├── turbo.json             # Turborepo configuration
└── README.md
```

## 🔧 How It Works

### Shared UI Package

The `@repo/ui` package provides platform-specific components:

**For Web (Next.js):**

```typescript
import { Button } from '@repo/ui';

<Button variant="primary" onClick={() => alert('Clicked!')}>
  Click me
</Button>
```

**For Mobile (React Native):**

```typescript
import { Button } from '@repo/ui/native';

<Button variant="primary" onPress={() => console.log('Pressed!')}>
  Press me
</Button>
```

### TypeScript Configuration

All workspaces use TypeScript with strict mode enabled:

- `packages/ui` - Compiles to `dist/` directory
- `apps/web` - Next.js handles TypeScript compilation
- `apps/mobile` - Expo handles TypeScript compilation

### Turborepo Pipeline

The `turbo.json` defines the build pipeline:

- `build` - Builds all packages and apps (with dependency ordering)
- `dev` - Runs all apps in development mode
- `lint` - Lints all workspaces
- `type-check` - Type-checks all workspaces

## 📝 Example Usage

Both apps (`web` and `mobile`) include comprehensive examples of the shared Button component:

1. **Counter Example** - Interactive counter with increment/decrement
2. **Message Example** - Display messages on button press
3. **Disabled State** - Shows disabled button variants

### Adding New Shared Components

1. Create component in `packages/ui/src/web/` for web version
2. Create component in `packages/ui/src/native/` for native version
3. Export from `packages/ui/src/index.ts` (web) and `packages/ui/src/native/index.ts` (native)
4. Rebuild the UI package: `npm run build` in `packages/ui`
5. Import in your apps

## 🛠️ Common Commands

```bash
# Install all dependencies
npm install

# Build all packages and apps
npm run build

# Run all apps in development
npm run dev

# Lint all workspaces
npm run lint

# Type-check all workspaces
npm run type-check

# Clean all build artifacts
npm run clean
```

## 📱 Mobile App Notes

The mobile app is configured with:

- **Expo SDK 50** - Latest stable Expo version
- **Expo Router** - File-based routing (similar to Next.js)
- **Metro bundler** - Configured for monorepo support
- **TypeScript** - Full type safety

The structure follows Ignite conventions for a clean, scalable architecture.

## 🌐 Web App Notes

The web app includes:

- **Next.js 14** - With App Router
- **Tailwind CSS** - For styling
- **TypeScript** - Full type safety
- **Transpiled packages** - `@repo/ui` is transpiled by Next.js

## 🎨 Customization

### Adding More Shared Components

Edit `packages/ui/src/web/` and `packages/ui/src/native/` to add more components like:

- Input fields
- Cards
- Modals
- Navigation components

### Styling

- **Web**: Uses Tailwind CSS (configured in `apps/web/tailwind.config.js`)
- **Mobile**: Uses StyleSheet API (see `packages/ui/src/native/Button.tsx`)

## 🐛 Troubleshooting

### Metro bundler issues (Mobile)

If you encounter module resolution issues:

```bash
cd apps/mobile
npm start -- --clear
```

### TypeScript errors

Rebuild the UI package:

```bash
cd packages/ui
npm run build
```

### Dependency issues

Clear all node_modules and reinstall:

```bash
npm run clean
rm -rf node_modules
npm install
```

## 📚 Learn More

- [Turborepo Documentation](https://turbo.build/repo/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)

## ✅ Next Steps

1. Install dependencies: `npm install`
2. Build UI package: `cd packages/ui && npm run build`
3. Start web app: `cd apps/web && npm run dev`
4. Start mobile app: `cd apps/mobile && npm run dev`
5. Start building your apps! 🚀
