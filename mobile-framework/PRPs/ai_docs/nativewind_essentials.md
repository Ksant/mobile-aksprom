# NativeWind Essentials

## Setup (Already configured in framework)
- Uses Tailwind CSS classes in React Native
- className prop instead of style
- Design tokens from global.css

## Core Components

### View Styling
```typescript
<View className="flex-1 bg-background p-4">
  <View className="bg-card rounded-lg border border-border p-4 mb-4">
    {/* Card content */}
  </View>
</View>
```

### Text Styling
```typescript
<Text className="text-2xl font-bold text-foreground mb-2">
  Title
</Text>
<Text className="text-sm text-muted-foreground">
  Description text
</Text>
```

### Pressable (Buttons)
```typescript
<Pressable className="bg-primary px-4 py-3 rounded-md active:opacity-80">
  <Text className="text-primary-foreground font-semibold text-center">
    Button Text
  </Text>
</Pressable>

// Outline variant
<Pressable className="border border-input px-4 py-3 rounded-md active:bg-muted">
  <Text className="text-foreground font-medium text-center">
    Outline Button
  </Text>
</Pressable>
```

### TextInput
```typescript
<TextInput
  className="border border-input bg-background rounded-md px-3 py-2 text-foreground"
  placeholderTextColor="hsl(var(--muted-foreground))"
  placeholder="Enter text"
/>

// With error
<TextInput
  className="border border-destructive bg-background rounded-md px-3 py-2"
/>
```

## Design Tokens

### Colors
```typescript
// Backgrounds
'bg-background'      // Main app background
'bg-card'           // Card background
'bg-primary'        // Brand color
'bg-secondary'      // Secondary brand
'bg-muted'          // Subtle background
'bg-accent'         // Accent highlights
'bg-destructive'    // Error/danger

// Text
'text-foreground'          // Primary text
'text-muted-foreground'    // Secondary text
'text-primary-foreground'  // Text on primary bg
'text-destructive'         // Error text

// Borders
'border-border'      // Default border
'border-input'       // Input borders
'border-destructive' // Error borders
```

### Spacing
```typescript
// Padding: p, px, py, pt, pb, pl, pr
'p-4'    // All sides
'px-6'   // Horizontal
'py-3'   // Vertical
'pt-2'   // Top only

// Margin: m, mx, my, mt, mb, ml, mr
'm-4'    // All sides
'mb-2'   // Bottom only

// Gap (for flex)
'gap-2'  // Between items
```

### Typography
```typescript
// Size
'text-xs'   // 12px
'text-sm'   // 14px
'text-base' // 16px (default)
'text-lg'   // 18px
'text-xl'   // 20px
'text-2xl'  // 24px
'text-3xl'  // 30px

// Weight
'font-normal'   // 400
'font-medium'   // 500
'font-semibold' // 600
'font-bold'     // 700

// Alignment
'text-left'
'text-center'
'text-right'
```

### Flexbox
```typescript
// Container
<View className="flex flex-row items-center justify-between">

// Direction
'flex-row'        // Horizontal
'flex-col'        // Vertical (default)

// Alignment
'items-start'     // Cross-axis start
'items-center'    // Cross-axis center
'items-end'       // Cross-axis end

'justify-start'   // Main-axis start
'justify-center'  // Main-axis center
'justify-between' // Space between
'justify-end'     // Main-axis end

// Flex properties
'flex-1'          // flex: 1
'flex-shrink'     // Shrink if needed
'flex-grow'       // Grow if space
```

### Sizing
```typescript
// Width
'w-full'   // 100%
'w-1/2'    // 50%
'w-screen' // Screen width

// Height
'h-full'   // 100%
'h-screen' // Screen height

// Fixed sizes
'w-12'     // 48px
'h-12'     // 48px
```

### Borders
```typescript
'border'          // All sides, 1px
'border-2'        // All sides, 2px
'border-t'        // Top only
'border-b'        // Bottom only

'rounded-none'    // 0
'rounded-sm'      // 2px
'rounded-md'      // 4px
'rounded-lg'      // 8px
'rounded-full'    // 9999px (circle)
```

## Common Patterns

### Card
```typescript
<View className="bg-card border border-border rounded-lg p-4 shadow-sm">
  <Text className="text-lg font-semibold text-foreground mb-2">
    Card Title
  </Text>
  <Text className="text-sm text-muted-foreground">
    Card content
  </Text>
</View>
```

### List Item
```typescript
<Pressable className="flex-row items-center py-3 px-4 border-b border-border active:bg-muted">
  <View className="flex-1">
    <Text className="text-base font-medium text-foreground">Title</Text>
    <Text className="text-sm text-muted-foreground">Subtitle</Text>
  </View>
</Pressable>
```

### Input Group
```typescript
<View className="mb-4">
  <Text className="text-sm font-medium text-foreground mb-2">Label</Text>
  <TextInput className="border border-input bg-background rounded-md px-3 py-2" />
  <Text className="text-xs text-muted-foreground mt-1">Helper text</Text>
</View>
```

## Utilities

### Conditional Classes
```typescript
import { cn } from '@/utils/cn'

<View className={cn(
  'px-4 py-2 rounded-md',
  isActive && 'bg-primary',
  isDisabled && 'opacity-50'
)} />
```

### Class Variance Authority
```typescript
import { cva, type VariantProps } from 'class-variance-authority'

const buttonVariants = cva(
  'px-4 py-2 rounded-md font-medium',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground',
        outline: 'border border-input',
        ghost: 'bg-transparent'
      },
      size: {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-4 py-2',
        lg: 'px-6 py-3 text-lg'
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'md'
    }
  }
)

// Usage
<Pressable className={buttonVariants({ variant: 'outline', size: 'lg' })} />
```

## Platform-Specific

### iOS Only
```typescript
import { Platform } from 'react-native'

<View className={Platform.OS === 'ios' ? 'pt-12' : 'pt-4'} />
```

### Safe Area
```typescript
import { SafeAreaView } from 'react-native-safe-area-context'

<SafeAreaView className="flex-1 bg-background" edges={['top', 'bottom']}>
  {/* Content */}
</SafeAreaView>
```
