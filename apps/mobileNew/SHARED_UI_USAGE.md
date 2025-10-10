# Using Shared UI Components in Mobile App

## Overview

This mobile app can use shared UI components from the `@repo/ui` package, which is compatible with both React 18 and React 19.

## Importing Components

```typescript
import { Button } from "@repo/ui/native"
```

**Important:** Always import from `@repo/ui/native` for React Native apps, not `@repo/ui` (which is for web).

## Available Components

### Button

A reusable button component with multiple variants.

**Props:**

- `children: React.ReactNode` - Button content/text
- `variant?: 'primary' | 'secondary' | 'outline'` - Visual style (default: 'primary')
- `onPress?: (event) => void` - Press handler
- `disabled?: boolean` - Disabled state
- `style?: ViewStyle` - Additional button styles
- `textStyle?: TextStyle` - Additional text styles

**Example Usage:**

```typescript
import React, { useState } from "react"
import { View } from "react-native"
import { Button } from "@repo/ui/native"

export function MyScreen() {
  const [count, setCount] = useState(0)

  return (
    <View>
      <Button
        variant="primary"
        onPress={() => setCount(count + 1)}
      >
        Increment: {count}
      </Button>

      <Button
        variant="secondary"
        onPress={() => setCount(count - 1)}
      >
        Decrement
      </Button>

      <Button
        variant="outline"
        onPress={() => setCount(0)}
      >
        Reset
      </Button>

      <Button
        variant="primary"
        disabled
      >
        Disabled Button
      </Button>
    </View>
  )
}
```

## Demo Screen

Check out `app/screens/SharedUIDemo.tsx` for a comprehensive example of using the shared Button component with:

- Counter functionality
- Message displays
- All three variants (primary, secondary, outline)
- Disabled states
- Custom styling

## Adding to Navigation

To add the SharedUIDemo screen to your app navigation:

1. Open `app/navigators/AppNavigator.tsx` (or relevant navigator)
2. Import the screen:
   ```typescript
   import { SharedUIDemoScreen } from "../screens/SharedUIDemo"
   ```
3. Add it to your stack/tab navigator:
   ```typescript
   <Stack.Screen name="SharedUIDemo" component={SharedUIDemoScreen} />
   ```

## Compatibility Notes

- ✅ React 19.1.0 (current mobile app version)
- ✅ React Native 0.81.4
- ✅ Expo SDK 54
- ✅ TypeScript 5.9+

The shared UI package peer dependencies are configured to accept both React 18 and React 19, so it works seamlessly with this Ignite boilerplate.

## Troubleshooting

### Module not found error

If you see `Cannot find module '@repo/ui/native'`:

1. Make sure you've installed dependencies:

   ```bash
   cd /path/to/TurboWithAllProj
   npm install
   ```

2. Build the UI package:

   ```bash
   cd packages/ui
   npm run build
   ```

3. Clear Metro cache:
   ```bash
   cd apps/mobileNew
   npm start -- --clear
   ```

### Type errors

If TypeScript can't find types:

1. Make sure the UI package is built (see above)
2. Restart your TypeScript server in your IDE
3. Check that `metro.config.js` is properly configured for monorepo

## Creating New Shared Components

To add more shared components:

1. Create web version in `packages/ui/src/web/YourComponent.tsx`
2. Create native version in `packages/ui/src/native/YourComponent.tsx`
3. Export from `packages/ui/src/index.ts` (for web)
4. Export from `packages/ui/src/native/index.ts` (for native)
5. Rebuild the UI package
6. Import in your mobile app:
   ```typescript
   import { YourComponent } from "@repo/ui/native"
   ```

## Benefits

- ✅ Code reuse between web and mobile
- ✅ Consistent UI across platforms
- ✅ Single source of truth for component logic
- ✅ TypeScript support
- ✅ Easy to maintain and update
- ✅ Platform-optimized rendering (web uses DOM, mobile uses native components)
