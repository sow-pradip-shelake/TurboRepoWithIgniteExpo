# Architecture Overview

## 🏗️ Monorepo Structure

```
┌─────────────────────────────────────────────────────────────┐
│                     Turborepo Monorepo                      │
└─────────────────────────────────────────────────────────────┘
                              │
                ┌─────────────┴─────────────┐
                │                           │
         ┌──────▼──────┐            ┌──────▼──────┐
         │    Apps     │            │  Packages   │
         └─────────────┘            └─────────────┘
                │                           │
        ┌───────┴────────┐                 │
        │                │                 │
   ┌────▼────┐      ┌────▼────┐      ┌────▼────┐
   │   web   │      │ mobile  │      │   ui    │
   │(Next.js)│      │  (Expo) │      │(Shared) │
   └────┬────┘      └────┬────┘      └────┬────┘
        │                │                 │
        │                │                 │
        └────────────────┴─────────────────┘
                         │
                  Imports @repo/ui
```

## 📦 Package Dependencies

```
apps/web
  └── depends on @repo/ui (web export)

apps/mobile
  └── depends on @repo/ui/native (native export)

packages/ui
  ├── src/web/Button.tsx (React DOM)
  └── src/native/Button.tsx (React Native)
```

## 🔄 Build Pipeline

```
┌──────────────────────────────────────────────────────┐
│ 1. Build packages/ui                                 │
│    - Compile TypeScript                              │
│    - Generate type declarations                      │
│    - Output to dist/                                 │
└────────────────┬─────────────────────────────────────┘
                 │
                 ▼
┌──────────────────────────────────────────────────────┐
│ 2. Build apps (parallel)                             │
│    ┌──────────────────┐  ┌──────────────────┐       │
│    │ apps/web         │  │ apps/mobile      │       │
│    │ - Next.js build  │  │ - Expo build     │       │
│    │ - Transpile UI   │  │ - Metro bundle   │       │
│    └──────────────────┘  └──────────────────┘       │
└──────────────────────────────────────────────────────┘
```

## 🎯 Component Flow

### Web App (Next.js)

```typescript
// apps/web/src/app/page.tsx
import { Button } from '@repo/ui';
                        ↓
// packages/ui/src/index.ts
export { Button } from './web/Button';
                        ↓
// packages/ui/src/web/Button.tsx
export const Button: React.FC<ButtonProps> = ({ ... }) => {
  return <button className="..." onClick={onClick}>{children}</button>;
};
```

### Mobile App (React Native)

```typescript
// apps/mobile/app/index.tsx
import { Button } from '@repo/ui/native';
                        ↓
// packages/ui/src/native/index.ts
export { Button } from './Button';
                        ↓
// packages/ui/src/native/Button.tsx
export const Button: React.FC<ButtonProps> = ({ ... }) => {
  return <TouchableOpacity onPress={onPress}><Text>{children}</Text></TouchableOpacity>;
};
```

## 🔧 TypeScript Configuration

```
Root tsconfig (implicit)
  │
  ├── packages/ui/tsconfig.json
  │   - Compiles src/ to dist/
  │   - Generates .d.ts files
  │
  ├── apps/web/tsconfig.json
  │   - Extends Next.js config
  │   - Resolves @repo/ui from node_modules
  │
  └── apps/mobile/tsconfig.json
      - Extends Expo config
      - Resolves @repo/ui from node_modules
```

## 🚀 Development Workflow

```
┌─────────────────────────────────────────────────────┐
│ Developer runs: npm run dev                         │
└────────────────┬────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────┐
│ Turbo starts all dev tasks in parallel:             │
│                                                      │
│ ┌────────────────────────────────────────────────┐ │
│ │ packages/ui: tsc --watch                       │ │
│ │ - Watches for changes                          │ │
│ │ - Rebuilds on save                             │ │
│ └────────────────────────────────────────────────┘ │
│                                                      │
│ ┌────────────────────────────────────────────────┐ │
│ │ apps/web: next dev                             │ │
│ │ - Hot reload enabled                           │ │
│ │ - Auto-transpiles @repo/ui                     │ │
│ └────────────────────────────────────────────────┘ │
│                                                      │
│ ┌────────────────────────────────────────────────┐ │
│ │ apps/mobile: expo start                        │ │
│ │ - Metro bundler running                        │ │
│ │ - Fast refresh enabled                         │ │
│ └────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

## 📱 Platform-Specific Implementations

### Button Component Comparison

| Feature            | Web (React DOM)      | Mobile (React Native) |
| ------------------ | -------------------- | --------------------- |
| **Base Element**   | `<button>`           | `<TouchableOpacity>`  |
| **Text Wrapper**   | Direct children      | `<Text>` component    |
| **Styling**        | Tailwind CSS classes | StyleSheet API        |
| **Event Handler**  | `onClick`            | `onPress`             |
| **Disabled State** | `disabled` prop      | `disabled` prop       |
| **Variants**       | CSS classes          | Style objects         |

### Web Button

```typescript
<button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
  Click me
</button>
```

### Native Button

```typescript
<TouchableOpacity style={{ backgroundColor: '#2563eb', padding: 12 }}>
  <Text style={{ color: '#ffffff' }}>Press me</Text>
</TouchableOpacity>
```

## 🎨 Styling Strategy

### Web (Tailwind CSS)

- Utility-first CSS framework
- Configured in `apps/web/tailwind.config.js`
- Scans UI package for classes
- JIT compilation for optimal bundle size

### Mobile (StyleSheet API)

- React Native's built-in styling
- JavaScript objects for styles
- Platform-specific adjustments possible
- Optimized for native performance

## 🔐 Type Safety

All components are fully typed with TypeScript:

```typescript
// Shared interface pattern
export interface ButtonProps {
  children: React.ReactNode
  variant?: "primary" | "secondary" | "outline"
  disabled?: boolean
  // Platform-specific props
  onClick?: () => void // Web only
  onPress?: () => void // Native only
  className?: string // Web only
  style?: ViewStyle // Native only
}
```

## 📊 Benefits of This Architecture

1. **Code Reuse**: Share components between web and mobile
2. **Type Safety**: Full TypeScript support across all platforms
3. **Independent Development**: Apps can be developed separately
4. **Consistent UI**: Same component logic, platform-optimized rendering
5. **Scalability**: Easy to add new apps or packages
6. **Fast Builds**: Turborepo caching and parallel execution
7. **Hot Reload**: Fast development experience on all platforms

## 🔄 Adding New Components

To add a new shared component (e.g., `Input`):

1. Create `packages/ui/src/web/Input.tsx`
2. Create `packages/ui/src/native/Input.tsx`
3. Export from `packages/ui/src/index.ts` (web)
4. Export from `packages/ui/src/native/index.ts` (native)
5. Rebuild: `npm run build` in packages/ui
6. Import in apps:
   - Web: `import { Input } from '@repo/ui';`
   - Mobile: `import { Input } from '@repo/ui/native';`

## 🧪 Testing Strategy (Future)

```
packages/ui/
  ├── src/
  │   ├── web/
  │   │   ├── Button.tsx
  │   │   └── Button.test.tsx      # Jest + React Testing Library
  │   └── native/
  │       ├── Button.tsx
  │       └── Button.test.tsx      # Jest + React Native Testing Library
```

## 📈 Scalability

This architecture supports:

- ✅ Multiple web apps
- ✅ Multiple mobile apps
- ✅ Multiple shared packages
- ✅ Shared utilities, hooks, types
- ✅ Shared configuration packages
- ✅ Design system packages

Example future structure:

```
packages/
  ├── ui/              # UI components
  ├── utils/           # Shared utilities
  ├── hooks/           # Shared React hooks
  ├── types/           # Shared TypeScript types
  ├── config/          # Shared configurations
  └── design-tokens/   # Design system tokens
```
