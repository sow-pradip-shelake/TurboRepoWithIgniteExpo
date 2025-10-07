# @repo/ui

Shared UI components library for both web and mobile applications.

## Usage

### Web (Next.js)

```typescript
import { Button } from '@repo/ui';

function App() {
  return (
    <Button variant="primary" onClick={() => console.log('Clicked!')}>
      Click me
    </Button>
  );
}
```

### Mobile (React Native)

```typescript
import { Button } from '@repo/ui/native';

function App() {
  return (
    <Button variant="primary" onPress={() => console.log('Pressed!')}>
      Press me
    </Button>
  );
}
```

## Components

### Button

A reusable button component with multiple variants.

**Props:**

- `children`: React.ReactNode - Button content
- `variant`: 'primary' | 'secondary' | 'outline' - Button style variant
- `disabled`: boolean - Disabled state
- Web-specific:
  - `onClick`: () => void - Click handler
  - `className`: string - Additional CSS classes
- Native-specific:
  - `onPress`: (event) => void - Press handler
  - `style`: ViewStyle - Additional button styles
  - `textStyle`: TextStyle - Additional text styles
