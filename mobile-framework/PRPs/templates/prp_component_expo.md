# PRP: Component - [Component Name]

## Goal
Create a reusable [Component Name] component that [brief description of what it does].

## Why
[Why this component is needed - reusability, consistency, better UX, etc.]

## Component Specification

### Props Interface
```typescript
interface [ComponentName]Props {
  // Required props
  [propName]: [type]

  // Optional props
  [optionalProp]?: [type]

  // Callbacks
  onPress?: () => void
  onChange?: (value: [type]) => void

  // Styling
  className?: string
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}
```

### Visual States
- [ ] Default state
- [ ] Hover/Active state (for Pressable)
- [ ] Disabled state
- [ ] Loading state (if applicable)
- [ ] Error state (if applicable)
- [ ] Empty state (if applicable)

### Variants
- [ ] `default` - [description]
- [ ] `outline` - [description]
- [ ] `ghost` - [description]
- [ ] [custom variant] - [description]

### Sizes
- [ ] `sm` - [dimensions/styling]
- [ ] `md` - [dimensions/styling]
- [ ] `lg` - [dimensions/styling]

## Implementation Pattern

### Basic Component Structure
```typescript
// components/ui/[component-name].tsx
import { View, Text, Pressable, type ViewProps } from 'react-native'
import { type VariantProps, cva } from 'class-variance-authority'
import { cn } from '@/utils/cn'

// Variant definitions using CVA
const componentVariants = cva(
  // Base classes (always applied)
  'rounded-md transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-primary',
        outline: 'border border-input bg-transparent',
        ghost: 'bg-transparent',
      },
      size: {
        sm: 'px-3 py-1.5',
        md: 'px-4 py-2',
        lg: 'px-6 py-3',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
)

export interface [ComponentName]Props
  extends ViewProps,
    VariantProps<typeof componentVariants> {
  title: string
  onPress?: () => void
  disabled?: boolean
  loading?: boolean
}

export function [ComponentName]({
  title,
  variant,
  size,
  className,
  onPress,
  disabled,
  loading,
  ...props
}: [ComponentName]Props) {
  return (
    <Pressable
      className={cn(
        componentVariants({ variant, size }),
        disabled && 'opacity-50',
        className
      )}
      onPress={onPress}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <Text className="text-center">Loading...</Text>
      ) : (
        <Text className="text-center font-medium">{title}</Text>
      )}
    </Pressable>
  )
}
```

### Component with Children
```typescript
import type { PropsWithChildren } from 'react'

export interface CardProps extends PropsWithChildren<ViewProps> {
  className?: string
}

export function Card({ children, className, ...props }: CardProps) {
  return (
    <View
      className={cn('bg-card border border-border rounded-lg p-4', className)}
      {...props}
    >
      {children}
    </View>
  )
}

// Sub-components pattern
export function CardHeader({ children, className }: PropsWithChildren<{ className?: string }>) {
  return <View className={cn('mb-4', className)}>{children}</View>
}

export function CardTitle({ children, className }: PropsWithChildren<{ className?: string }>) {
  return (
    <Text className={cn('text-lg font-semibold text-foreground', className)}>
      {children}
    </Text>
  )
}

export function CardContent({ children, className }: PropsWithChildren<{ className?: string }>) {
  return <View className={cn('', className)}>{children}</View>
}
```

### Form Input Component
```typescript
import { TextInput, View, Text, type TextInputProps } from 'react-native'
import { forwardRef } from 'react'

export interface InputProps extends TextInputProps {
  label?: string
  error?: string
  helperText?: string
  className?: string
}

export const Input = forwardRef<TextInput, InputProps>(
  ({ label, error, helperText, className, ...props }, ref) => {
    return (
      <View className="mb-4">
        {label && (
          <Text className="text-sm font-medium text-foreground mb-2">{label}</Text>
        )}
        <TextInput
          ref={ref}
          className={cn(
            'border border-input bg-background rounded-md px-3 py-2 text-foreground',
            error && 'border-destructive',
            className
          )}
          placeholderTextColor="hsl(var(--muted-foreground))"
          {...props}
        />
        {error && (
          <Text className="text-destructive text-sm mt-1">{error}</Text>
        )}
        {helperText && !error && (
          <Text className="text-muted-foreground text-sm mt-1">{helperText}</Text>
        )}
      </View>
    )
  }
)

Input.displayName = 'Input'
```

### List Item Component
```typescript
import { Pressable, View, Text } from 'react-native'

export interface ListItemProps {
  title: string
  subtitle?: string
  onPress?: () => void
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  disabled?: boolean
}

export function ListItem({
  title,
  subtitle,
  onPress,
  leftIcon,
  rightIcon,
  disabled,
}: ListItemProps) {
  return (
    <Pressable
      className={cn(
        'flex-row items-center py-3 px-4 bg-card border-b border-border',
        'active:bg-muted',
        disabled && 'opacity-50'
      )}
      onPress={onPress}
      disabled={disabled}
    >
      {leftIcon && <View className="mr-3">{leftIcon}</View>}

      <View className="flex-1">
        <Text className="text-base font-medium text-foreground">{title}</Text>
        {subtitle && (
          <Text className="text-sm text-muted-foreground mt-0.5">{subtitle}</Text>
        )}
      </View>

      {rightIcon && <View className="ml-3">{rightIcon}</View>}
    </Pressable>
  )
}
```

### Loading Component
```typescript
import { ActivityIndicator, View, Text } from 'react-native'

export interface LoadingProps {
  message?: string
  size?: 'small' | 'large'
  className?: string
}

export function Loading({ message, size = 'large', className }: LoadingProps) {
  return (
    <View className={cn('flex-1 items-center justify-center p-4', className)}>
      <ActivityIndicator size={size} color="hsl(var(--primary))" />
      {message && (
        <Text className="text-muted-foreground mt-4 text-center">{message}</Text>
      )}
    </View>
  )
}
```

### Empty State Component
```typescript
export interface EmptyStateProps {
  title: string
  description?: string
  icon?: React.ReactNode
  action?: {
    label: string
    onPress: () => void
  }
}

export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center p-8">
      {icon && <View className="mb-4">{icon}</View>}

      <Text className="text-lg font-semibold text-foreground text-center mb-2">
        {title}
      </Text>

      {description && (
        <Text className="text-sm text-muted-foreground text-center mb-6">
          {description}
        </Text>
      )}

      {action && (
        <Pressable
          className="bg-primary px-6 py-3 rounded-md"
          onPress={action.onPress}
        >
          <Text className="text-primary-foreground font-semibold">
            {action.label}
          </Text>
        </Pressable>
      )}
    </View>
  )
}
```

## Design Tokens Reference

### Colors (use with className)
```typescript
// Background colors
'bg-background'      // Main background
'bg-card'           // Card background
'bg-primary'        // Primary brand color
'bg-secondary'      // Secondary color
'bg-muted'          // Muted background
'bg-accent'         // Accent color
'bg-destructive'    // Error/danger color

// Text colors
'text-foreground'          // Main text
'text-primary-foreground'  // Text on primary
'text-muted-foreground'    // Muted text
'text-destructive'         // Error text

// Border colors
'border-border'      // Default border
'border-input'       // Input border
'border-destructive' // Error border
```

### Spacing
```typescript
// Padding
'p-{n}'   // All sides
'px-{n}'  // Horizontal
'py-{n}'  // Vertical

// Margin
'm-{n}'   // All sides
'mx-{n}'  // Horizontal
'my-{n}'  // Vertical

// Gap
'gap-{n}' // Flex gap

// Common values: 0, 0.5, 1, 2, 3, 4, 6, 8, 12, 16
```

### Typography
```typescript
// Size
'text-xs'   // 12px
'text-sm'   // 14px
'text-base' // 16px
'text-lg'   // 18px
'text-xl'   // 20px
'text-2xl'  // 24px

// Weight
'font-normal'   // 400
'font-medium'   // 500
'font-semibold' // 600
'font-bold'     // 700
```

## Usage Examples

### Basic Usage
```typescript
// In a screen
import { [ComponentName] } from '@/components/ui/[component-name]'

export default function ExampleScreen() {
  return (
    <View className="p-4">
      <[ComponentName]
        variant="default"
        size="md"
        onPress={() => console.log('Pressed')}
      />
    </View>
  )
}
```

### With State
```typescript
function InteractiveExample() {
  const [loading, setLoading] = useState(false)

  const handlePress = async () => {
    setLoading(true)
    try {
      await someAsyncOperation()
    } finally {
      setLoading(false)
    }
  }

  return (
    <[ComponentName]
      loading={loading}
      onPress={handlePress}
    />
  )
}
```

### Composition Pattern
```typescript
// Composing multiple components
function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{feature.name}</CardTitle>
      </CardHeader>
      <CardContent>
        <Text className="text-muted-foreground">{feature.description}</Text>
      </CardContent>
    </Card>
  )
}
```

## Accessibility Considerations

- [ ] Use `accessibilityLabel` for screen readers
- [ ] Set `accessibilityRole` appropriately
- [ ] Provide `accessibilityHint` for complex interactions
- [ ] Ensure touch targets are at least 44x44 points
- [ ] Test with TalkBack (Android) and VoiceOver (iOS)

```typescript
<Pressable
  accessibilityRole="button"
  accessibilityLabel="Save changes"
  accessibilityHint="Saves your current changes to the feature"
  onPress={handleSave}
>
  <Text>Save</Text>
</Pressable>
```

## Testing

### Component Test Example
```typescript
// components/ui/__tests__/[component-name].test.tsx
import { render, fireEvent } from '@testing-library/react-native'
import { [ComponentName] } from '../[component-name]'

describe('[ComponentName]', () => {
  it('renders correctly', () => {
    const { getByText } = render(<[ComponentName] title="Test" />)
    expect(getByText('Test')).toBeTruthy()
  })

  it('calls onPress when pressed', () => {
    const onPress = jest.fn()
    const { getByText } = render(
      <[ComponentName] title="Test" onPress={onPress} />
    )

    fireEvent.press(getByText('Test'))
    expect(onPress).toHaveBeenCalledTimes(1)
  })

  it('disables press when disabled', () => {
    const onPress = jest.fn()
    const { getByText } = render(
      <[ComponentName] title="Test" onPress={onPress} disabled />
    )

    fireEvent.press(getByText('Test'))
    expect(onPress).not.toHaveBeenCalled()
  })
})
```

## Validation Checklist

- [ ] Component exports are correctly typed
- [ ] All variants render correctly
- [ ] All sizes work as expected
- [ ] Disabled state works
- [ ] Loading state works (if applicable)
- [ ] Accessibility labels are present
- [ ] Component is responsive
- [ ] Works on iOS and Android
- [ ] No console warnings
- [ ] Follows NativeWind patterns
- [ ] Uses design tokens consistently

## Performance Considerations

- [ ] Use `React.memo` for expensive components
- [ ] Memoize callbacks with `useCallback`
- [ ] Avoid inline functions in render
- [ ] Use `key` prop correctly in lists
- [ ] Consider lazy loading for heavy components

```typescript
import { memo, useCallback } from 'react'

export const [ComponentName] = memo(function [ComponentName]({
  onPress,
  ...props
}: [ComponentName]Props) {
  const handlePress = useCallback(() => {
    onPress?.()
  }, [onPress])

  return (
    <Pressable onPress={handlePress} {...props}>
      {/* Component content */}
    </Pressable>
  )
})
```

## Definition of Done

- [ ] Component created in `components/ui/[component-name].tsx`
- [ ] All variants implemented and working
- [ ] TypeScript types are correct
- [ ] Accessibility labels added
- [ ] Component is documented with JSDoc
- [ ] Usage examples work
- [ ] Tests written and passing
- [ ] Works on both iOS and Android
- [ ] No TypeScript errors
- [ ] No lint warnings

## Notes
[Add any additional context, design decisions, or implementation notes here]
