---
description: Create a new reusable component with variants and TypeScript types
---

You are creating a new React Native component using NativeWind and TypeScript.

## Component Name
Ask the user for the component name if not provided in the command.

## Component Type
Ask the user to choose the component type:
1. **Simple** - Basic component (View/Text/Pressable)
2. **Form** - Input/form control with validation
3. **Layout** - Container/wrapper component
4. **List** - List item or card component

## Steps

### 1. Create Component File
Create `components/ui/{component-name}.tsx`

### 2. Use This Template Based on Type

#### Simple Component
```typescript
import { View, Text, Pressable, type ViewProps } from 'react-native'
import { type VariantProps, cva } from 'class-variance-authority'
import { cn } from '@/utils/cn'

const {componentName}Variants = cva(
  'rounded-md',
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

export interface {ComponentName}Props
  extends ViewProps,
    VariantProps<typeof {componentName}Variants> {
  children?: React.ReactNode
  onPress?: () => void
  disabled?: boolean
}

export function {ComponentName}({
  children,
  variant,
  size,
  className,
  onPress,
  disabled,
  ...props
}: {ComponentName}Props) {
  return (
    <Pressable
      className={cn(
        {componentName}Variants({ variant, size }),
        disabled && 'opacity-50',
        className
      )}
      onPress={onPress}
      disabled={disabled}
      {...props}
    >
      {children}
    </Pressable>
  )
}
```

#### Form Component
```typescript
import { TextInput, View, Text, type TextInputProps } from 'react-native'
import { forwardRef } from 'react'
import { cn } from '@/utils/cn'

export interface {ComponentName}Props extends TextInputProps {
  label?: string
  error?: string
  helperText?: string
  className?: string
}

export const {ComponentName} = forwardRef<TextInput, {ComponentName}Props>(
  ({ label, error, helperText, className, ...props }, ref) => {
    return (
      <View className="mb-4">
        {label && (
          <Text className="text-sm font-medium text-foreground mb-2">
            {label}
          </Text>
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
          <Text className="text-muted-foreground text-sm mt-1">
            {helperText}
          </Text>
        )}
      </View>
    )
  }
)

{ComponentName}.displayName = '{ComponentName}'
```

#### Layout Component
```typescript
import { View, type ViewProps } from 'react-native'
import type { PropsWithChildren } from 'react'
import { cn } from '@/utils/cn'

export interface {ComponentName}Props extends PropsWithChildren<ViewProps> {
  className?: string
}

export function {ComponentName}({
  children,
  className,
  ...props
}: {ComponentName}Props) {
  return (
    <View
      className={cn('bg-card border border-border rounded-lg p-4', className)}
      {...props}
    >
      {children}
    </View>
  )
}
```

#### List Component
```typescript
import { Pressable, View, Text } from 'react-native'
import { cn } from '@/utils/cn'

export interface {ComponentName}Props {
  title: string
  subtitle?: string
  onPress?: () => void
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  disabled?: boolean
  className?: string
}

export function {ComponentName}({
  title,
  subtitle,
  onPress,
  leftIcon,
  rightIcon,
  disabled,
  className,
}: {ComponentName}Props) {
  return (
    <Pressable
      className={cn(
        'flex-row items-center py-3 px-4 bg-card border-b border-border active:bg-muted',
        disabled && 'opacity-50',
        className
      )}
      onPress={onPress}
      disabled={disabled}
    >
      {leftIcon && <View className="mr-3">{leftIcon}</View>}

      <View className="flex-1">
        <Text className="text-base font-medium text-foreground">
          {title}
        </Text>
        {subtitle && (
          <Text className="text-sm text-muted-foreground mt-0.5">
            {subtitle}
          </Text>
        )}
      </View>

      {rightIcon && <View className="ml-3">{rightIcon}</View>}
    </Pressable>
  )
}
```

### 3. Export from Index
Add to `components/ui/index.ts`:
```typescript
export * from './{component-name}'
```

### 4. Create Usage Example
Create example in the component file:
```typescript
/**
 * Usage Example:
 *
 * import { {ComponentName} } from '@/components/ui/{component-name}'
 *
 * <{ComponentName}
 *   variant="default"
 *   size="md"
 *   onPress={() => console.log('Pressed')}
 * >
 *   Content
 * </{ComponentName}>
 */
```

### 5. Validation
Run validation gates:
```bash
npm run type-check  # Must pass
npm run lint        # Must pass
```

## Customization Options

Ask the user if they want to customize:
- Variants (add custom variants beyond default/outline/ghost)
- Colors (use different design tokens)
- Animations (add press animations, transitions)
- Icons (integrate with lucide-react-native)

## Accessibility

Remind to add:
- `accessibilityRole`
- `accessibilityLabel`
- `accessibilityHint` (for complex interactions)

## Output

Show the created file path and confirm:
- ✅ Component created
- ✅ TypeScript types defined
- ✅ Variants configured
- ✅ Exported from index
- ✅ Usage example provided
- ✅ Validation passed
