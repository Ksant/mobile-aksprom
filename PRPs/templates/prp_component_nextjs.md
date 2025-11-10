# PRP: [Component Name] Component

## Goal
Create a reusable [Component Name] component that [specific functionality] with full TypeScript support, accessibility, and shadcn/ui integration, potentially displaying status of background jobs.

## Why
[Why this component is needed - reusability, consistency, performance benefits, especially in displaying asynchronous process status]

## Requirements

### Component Requirements
- [ ] TypeScript interfaces for all props
- [ ] Server Component by default (Client only if needed)
- [ ] Accessible (ARIA labels, keyboard navigation)
- [ ] Responsive design
- [ ] Dark mode support via Tailwind
- [ ] Composable with shadcn/ui patterns
- [ ] **Ability to display status of related background jobs (e.g., PENDING, PROCESSING, COMPLETED, FAILED)**

### Variants & States
- [ ] [Variant 1: e.g., size: 'sm' | 'md' | 'lg']
- [ ] [Variant 2: e.g., variant: 'default' | 'outline' | 'ghost']
- [ ] Loading state
- [ ] Disabled state
- [ ] Error state
- [ ] Empty/placeholder state
- [ ] **Status indicators (e.g., spinner for PROCESSING, checkmark for COMPLETED, cross for FAILED)**

### Integration Requirements
- [ ] Works with React Hook Form
- [ ] Compatible with Server Actions
- [ ] Supports ref forwarding
- [ ] Slot pattern support (if applicable)
- [ ] **Receives and displays data from Prisma, potentially reflecting Inngest job status.**

## Context

### Component Structure Pattern
```typescript
// components/ui/component-name.tsx
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const componentVariants = cva(
  "base-classes",
  {
    variants: {
      variant: {
        default: "default-classes",
        secondary: "secondary-classes",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 px-3",
        lg: "h-11 px-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ComponentNameProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof componentVariants> {
  // Additional props, e.g., status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'
  status?: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'
}

const ComponentName = React.forwardRef<
  HTMLDivElement,
  ComponentNameProps
>(({ className, variant, size, status, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(componentVariants({ variant, size, className }))}
      {...props}
    >
      {/* Render status indicator based on 'status' prop */}
      {status === 'PROCESSING' && <span className="animate-spin">⚙️</span>}
      {status === 'COMPLETED' && <span>✅</span>}
      {status === 'FAILED' && <span>❌</span>}
      {props.children}
    </div>
  )
})
ComponentName.displayName = "ComponentName"

export { ComponentName, componentVariants }
```

### Compound Component Pattern (if applicable)
```typescript
// For complex components with multiple parts
const ComponentContext = React.createContext<{}>({})

const ComponentRoot = React.forwardRef<>(() => {})
const ComponentTrigger = React.forwardRef<>(() => {})
const ComponentContent = React.forwardRef<>(() => {})

export const Component = Object.assign(ComponentRoot, {
  Trigger: ComponentTrigger,
  Content: ComponentContent,
})
```

### Server vs Client Decision Tree
```
Need state/hooks? → Client Component
Need event handlers? → Client Component  
Need browser APIs? → Client Component
Everything else → Server Component (default)
```

### Accessibility Checklist
- [ ] Proper ARIA roles
- [ ] ARIA labels for interactive elements
- [ ] Keyboard navigation (Tab, Enter, Escape)
- [ ] Focus management
- [ ] Screen reader announcements
- [ ] Color contrast (4.5:1 minimum)

### shadcn/ui Integration
```typescript
// Extend existing shadcn/ui component
import { Button } from "@/components/ui/button"

export function ComponentName() {
  return (
    <Button variant="outline" size="sm">
      Click me
    </Button>
  )
}
```

### Testing Patterns
```typescript
// components/ui/__tests__/component-name.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ComponentName } from '../component-name'

describe('ComponentName', () => {
  it('renders with default props', () => {
    render(<ComponentName>Content</ComponentName>)
    expect(screen.getByText('Content')).toBeInTheDocument()
  })
  
  it('handles click events', async () => {
    const handleClick = vi.fn()
    render(<ComponentName onClick={handleClick}>Click me</ComponentName>)
    
    await userEvent.click(screen.getByText('Click me'))
    expect(handleClick).toHaveBeenCalled()
  })

  it('displays processing status', () => {
    render(<ComponentName status="PROCESSING">Task</ComponentName>)
    expect(screen.getByText('⚙️')).toBeInTheDocument()
  })
})
```

## Implementation Blueprint

### Task 1: Create Base Component
```bash
# Create component file
touch components/ui/component-name.tsx

# Create test file
touch components/ui/__tests__/component-name.test.tsx

# Create story file (if using Storybook)
touch components/ui/component-name.stories.tsx
```

### Task 2: Define TypeScript Interface
```typescript
import { JobStatus } from '@prisma/client' // Import JobStatus enum

export interface ComponentNameProps
  extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode
  variant?: 'default' | 'secondary'
  size?: 'sm' | 'md' | 'lg'
  asChild?: boolean // For Radix UI Slot pattern
  status?: JobStatus // Add status prop
}
```

### Task 3: Implement Component Logic
- Use CVA for variant styling
- Implement ref forwarding
- Add proper display name
- Handle all props correctly
- **Render visual indicators based on `status` prop.**

### Task 4: Add Styling
```typescript
const componentVariants = cva(
  // Base styles
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    // Variants
  }
)
```

### Task 5: Handle Interactions
```typescript
// Only if Client Component needed
'use client'

const [state, setState] = React.useState()
const handleInteraction = React.useCallback(() => {
  // Handle user interaction
}, [dependencies])
```

### Task 6: Add Accessibility
```typescript
<Component
  role="button"
  aria-label="Descriptive label"
  aria-pressed={isPressed}
  tabIndex={0}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleClick()
    }
  }}
/>
```

### Task 7: Export Component
```typescript
// components/ui/index.ts
export { ComponentName } from './component-name'
export type { ComponentNameProps } from './component-name'
```

### Task 8: Create Documentation
```typescript
// Usage examples
import { ComponentName } from '@/components/ui/component-name'

// Basic usage
<ComponentName>Content</ComponentName>

// With variants
<ComponentName variant="secondary" size="lg">
  Large Secondary
</ComponentName>

// With custom styling
<ComponentName className="mt-4 w-full">
  Full Width
</ComponentName>

// With status
<ComponentName status="PROCESSING">Generating...</ComponentName>
```

## Validation Loop

### Component Testing
```bash
# Run component tests
npm test components/ui/component-name.test.tsx

# Test accessibility
npm run test:a11y
```

### Visual Testing
```bash
# If using Storybook
npm run storybook
# Check all variants and states
```

### Integration Testing
```bash
# Test in actual pages
# Verify Server/Client rendering
# Check with forms if applicable
# Verify status updates correctly
```

### Type Checking
```bash
npm run type-check
# Ensure no TypeScript errors
```

## Success Checklist

- [ ] Component renders correctly
- [ ] All variants work as expected
- [ ] TypeScript types are comprehensive
- [ ] Accessible via keyboard
- [ ] Screen reader friendly
- [ ] Responsive on all screen sizes
- [ ] Dark mode compatible
- [ ] Ref forwarding works
- [ ] Props are properly typed
- [ ] No console errors/warnings
- [ ] Tests cover main use cases
- [ ] Documentation is clear
- [ ] Exports are correct
- [ ] Performance is optimized
- [ ] **Status indicators correctly reflect the state of background jobs.**

## Common Patterns

### Loading State
```typescript
if (isLoading) {
  return <Skeleton className="h-10 w-full" />
}
```

### Error State
```typescript
if (error) {
  return (
    <Alert variant="destructive">
      <AlertDescription>{error.message}</AlertDescription>
    </Alert>
  )
}
```

### Empty State
```typescript
if (!data || data.length === 0) {
  return (
    <div className="text-center py-8 text-muted-foreground">
      No items found
    </div>
  )
}
```

### Composition Pattern
```typescript
<Card>
  <CardHeader>
    <ComponentName variant="secondary" />
  </CardHeader>
  <CardContent>
    {/* Content */}
  </CardContent>
</Card>
```

---
