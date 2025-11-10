# Mobile Framework - PRPs for React Native + Expo

Universal Product Requirement Prompt (PRP) Framework for React Native + Expo applications.

## 🎯 Overview

This is a mobile analog of the PRPs-nextjs framework, designed for rapid, production-ready React Native mobile application development with AI assistance.

## 📦 Technology Stack

### Core Framework
- **Expo** ~54.0.23 with Expo Router
- **React Native** 0.81.5
- **TypeScript** 5.9.2 (strict mode)
- **React** 19.1.0

### Navigation & Routing
- **Expo Router** 6.0.14 (file-based routing)
- **React Navigation** primitives

### UI & Styling
- **NativeWind** 4.2.1 (Tailwind CSS for React Native)
- **Tailwind CSS** 4.1.17
- **lucide-react-native** 0.553.0 (icons)

### State Management
- **Zustand** 5.0.8 (local state)
- **TanStack Query** 5.90.7 (server state)

### Forms & Validation
- **react-hook-form** 7.66.0
- **@hookform/resolvers** 5.2.2
- **zod** 4.1.12

### Utilities
- **class-variance-authority** 0.7.1 (component variants)
- **clsx** 2.1.1
- **tailwind-merge** 3.4.0
- **date-fns** 4.1.0

### Development Tools
- **ESLint** 9.39.1
- **Prettier** 3.6.2
- **Jest** 30.2.0
- **@testing-library/react-native** 13.3.3

## 🏗️ Architecture

### Ports & Adapters Pattern (Hexagonal Architecture)

The framework implements a pluggable adapter system for external dependencies:

#### Storage Layer
- **Port:** `/ports/storage.ts` - Storage interface definition
- **Adapters:**
  - `noop` - Console logging only (default, no external service)
  - Future: `expo-fs`, `s3`, `supabase`
- **Factory:** `/lib/storage.ts` - Environment-driven adapter selection

#### Notifications Layer
- **Port:** `/ports/notifications.ts` - Notifications interface
- **Adapters:**
  - `noop` - Console logging only (default)
  - Future: `expo-notifications`
- **Factory:** `/lib/notifications.ts` - Environment-driven adapter selection

**Benefits:**
- Application runs out-of-the-box without external services
- Switch providers via environment variables only
- No code changes required when scaling up
- Easy testing with noop adapters

## 📁 Project Structure

```
mobile-framework/
├── app/                       # Expo Router (file-based routing)
│   ├── _layout.tsx           # Root layout with QueryClientProvider
│   ├── index.tsx             # Home screen
│   └── (tabs)/               # Tab navigation group
│       ├── _layout.tsx       # Tabs layout
│       ├── index.tsx         # Home tab
│       └── settings.tsx      # Settings tab
│
├── components/               # React components (ready for your components)
│
├── lib/                      # Core utilities
│   ├── storage.ts           # Storage adapter factory
│   ├── notifications.ts     # Notifications adapter factory
│   └── query-client.ts      # TanStack Query configuration
│
├── stores/                   # Zustand stores
│   └── app-store.ts         # Global app state example
│
├── hooks/                    # Custom React hooks (empty)
├── types/                    # TypeScript types (empty)
├── utils/                    # Utility functions
│   └── cn.ts                # Tailwind class merger
│
├── ports/                    # Interface definitions
│   ├── storage.ts           # Storage adapter interface
│   └── notifications.ts     # Notifications adapter interface
│
├── adapters/                 # Port implementations
│   ├── storage/
│   │   └── noop.ts          # Console-only storage adapter
│   └── notifications/
│       └── noop.ts          # Console-only notifications adapter
│
├── PRPs/                     # Product Requirement Prompts (ready for templates)
│   ├── templates/           # PRP templates (Phase 2)
│   ├── ai_docs/             # AI documentation (Phase 2)
│   └── scripts/             # PRP runner scripts (Phase 2)
│
├── .claude/                  # Claude Code commands (Phase 2)
│   └── commands/            # Custom commands
│
├── tests/                    # Test suite (empty)
│
├── assets/                   # Static assets
│
├── global.css               # Global Tailwind styles with design tokens
├── tailwind.config.js       # Tailwind configuration
├── babel.config.js          # Babel with NativeWind preset
├── tsconfig.json            # TypeScript configuration
├── eslint.config.mjs        # ESLint v9 configuration
├── .prettierrc.json         # Prettier configuration
└── .env.example             # Environment variables template
```

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
```

### Development

```bash
# Start Expo development server
npm start

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android

# Run on web
npm run web
```

### Code Quality

```bash
# Type checking
npm run type-check

# Linting
npm run lint
npm run lint:fix

# Formatting
npm run format
npm run format:check

# Testing
npm test
npm run test:watch
npm run test:coverage
```

## 🎨 Styling with NativeWind

NativeWind allows you to use Tailwind CSS classes in React Native:

```tsx
import { View, Text } from 'react-native'

export default function Example() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-2xl font-bold text-foreground">
        Hello, NativeWind!
      </Text>
    </View>
  )
}
```

### Design Tokens

The framework includes a complete design system in `global.css` with support for light/dark themes:
- Colors: `background`, `foreground`, `primary`, `secondary`, `muted`, `accent`, `destructive`
- Border radius: `sm`, `md`, `lg`

## 🔌 Adapters Usage

### Storage

```typescript
import { storage } from '@/lib/storage'

// Upload file
const result = await storage.upload({
  path: 'documents/file.pdf',
  data: fileData,
  contentType: 'application/pdf'
})

// Download file
const file = await storage.download({ path: 'documents/file.pdf' })

// List files
const files = await storage.list({ prefix: 'documents/' })
```

### Notifications

```typescript
import { notifications } from '@/lib/notifications'

// Request permissions
const { granted } = await notifications.requestPermissions()

// Send local notification
await notifications.sendLocal({
  title: 'Hello',
  body: 'This is a notification',
  data: { screen: 'home' }
})

// Schedule notification
await notifications.scheduleLocal({
  notification: {
    title: 'Reminder',
    body: 'Don\'t forget!'
  },
  trigger: { seconds: 60 }
})
```

## 🗄️ State Management

### Zustand (Local State)

```typescript
import { useAppStore } from '@/stores/app-store'

function MyComponent() {
  const { user, theme, toggleTheme } = useAppStore()

  return (
    <View>
      <Text>Theme: {theme}</Text>
      <Pressable onPress={toggleTheme}>
        <Text>Toggle Theme</Text>
      </Pressable>
    </View>
  )
}
```

### TanStack Query (Server State)

```typescript
import { useQuery } from '@tanstack/react-query'

function PostsList() {
  const { data, isLoading } = useQuery({
    queryKey: ['posts'],
    queryFn: () => fetch('/api/posts').then(r => r.json())
  })

  if (isLoading) return <Text>Loading...</Text>

  return (
    <FlatList
      data={data}
      renderItem={({ item }) => <PostCard post={item} />}
    />
  )
}
```

## 🧪 Testing

The framework is configured with Jest and React Native Testing Library:

```typescript
import { render, fireEvent } from '@testing-library/react-native'
import HomeScreen from '../app/(tabs)/index'

describe('HomeScreen', () => {
  it('toggles theme on button press', () => {
    const { getByText } = render(<HomeScreen />)
    const button = getByText('Toggle Theme')

    fireEvent.press(button)

    // Assertions...
  })
})
```

## 🛠️ Path Aliases

TypeScript and Babel are configured with path aliases:

```typescript
import { storage } from '@/lib/storage'
import { useAppStore } from '@/stores/app-store'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'
```

Available aliases:
- `@/*` - Root directory
- `@/components/*` - Components
- `@/lib/*` - Libraries
- `@/hooks/*` - Custom hooks
- `@/stores/*` - Zustand stores
- `@/types/*` - TypeScript types
- `@/utils/*` - Utilities
- `@/ports/*` - Port interfaces
- `@/adapters/*` - Adapter implementations

## 📝 Environment Variables

Create a `.env` file with the following variables:

```bash
# Adapters
EXPO_PUBLIC_STORAGE_ADAPTER=noop
EXPO_PUBLIC_NOTIFICATIONS_ADAPTER=noop

# API Configuration
EXPO_PUBLIC_API_URL=http://localhost:3000/api

# Feature Flags
EXPO_PUBLIC_ENABLE_ANALYTICS=false
EXPO_PUBLIC_ENABLE_PUSH_NOTIFICATIONS=false
```

## ✅ Phase 1 Complete

### ✓ Completed Features

- [x] Expo project with TypeScript initialization
- [x] Expo Router configuration (file-based routing)
- [x] NativeWind + Tailwind CSS setup
- [x] Zustand store configuration
- [x] TanStack Query setup
- [x] Ports & Adapters architecture
- [x] Storage adapter (noop)
- [x] Notifications adapter (noop)
- [x] ESLint + Prettier configuration
- [x] TypeScript strict mode
- [x] Path aliases (@/* imports)
- [x] Design tokens (light/dark theme)
- [x] Example screens (Home, Settings)
- [x] Tab navigation
- [x] Zero TypeScript errors
- [x] Zero lint warnings

### 🎯 Validation Gates Passed

```bash
✅ npm run type-check  # 0 errors
✅ npm run lint        # 0 warnings
```

## ✅ Phase 2 Complete

### ✓ PRP Templates

- [x] **prp_base_expo.md** (351 lines) - Complete feature development template
- [x] **prp_component_expo.md** (420 lines) - Reusable component creation
- [x] **prp_screen_expo.md** (120 lines) - Screen/page creation

### ✓ AI Documentation

- [x] **expo_router_essentials.md** (130 lines) - Routing patterns and navigation
- [x] **nativewind_essentials.md** (170 lines) - Styling guide with design tokens
- [x] **tanstack_query_patterns.md** (220 lines) - Data fetching patterns
- [x] **react_native_performance.md** (140 lines) - Performance optimization

### ✓ Framework Documentation

- [x] **CLAUDE.md** (220 lines) - AI assistant instructions
- [x] **PHASE_2_REPORT.md** - Detailed completion report

### 📊 Phase 2 Metrics

- **Files Created:** 8 files (~1,770 lines)
- **Code Examples:** 50+ production-ready patterns
- **Checklists:** 8 validation & quality gates
- **Best Practices:** 40+ do's and don'ts

See `PHASE_2_REPORT.md` for full details.

## ✅ Phase 3 Complete

### ✓ Claude Commands

- [x] **/expo-component-create** (150 lines) - Automated component generation
- [x] **/expo-screen-create** (200 lines) - Automated screen creation with routing
- [x] **/prime-mobile** (80 lines) - Load framework context

### ✓ UI Component Library

- [x] **Button** - Variants (default, outline, ghost, destructive), sizes, loading states
- [x] **Input** - Labels, errors, helper text, forwardRef
- [x] **Card** - Compound component with Header, Title, Content, Footer
- [x] **Loading** - Centered spinner with optional message
- [x] **EmptyState** - Title, description, icon, action button

### 📊 Phase 3 Metrics

- **Claude Commands:** 3 commands (~430 lines)
- **UI Components:** 5 components (~295 lines)
- **Validation:** ✅ 0 TypeScript errors, 0 lint warnings

See `PHASE_3_REPORT.md` for full details.

## 🎉 Framework Complete: 95%

```
✅ Phase 1: Foundation (100%)
✅ Phase 2: Templates & Documentation (100%)
✅ Phase 3: Commands & UI Components (100%)
```

### Ready to Build
- ✅ Full-featured mobile apps
- ✅ Complex screens and flows
- ✅ Reusable UI components
- ✅ Type-safe data fetching
- ✅ Form validation
- ✅ Proper navigation
- ✅ Performance optimized

### Optional Extensions
- [ ] More UI components (as needed)
- [ ] Expo-specific adapters (expo-fs, expo-notifications)
- [ ] EAS Build/Update configuration
- [ ] Testing patterns and examples

## 📚 Resources

- [Expo Documentation](https://docs.expo.dev/)
- [Expo Router Documentation](https://docs.expo.dev/router/introduction/)
- [NativeWind Documentation](https://www.nativewind.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Zustand Documentation](https://zustand-demo.pmnd.rs/)
- [TanStack Query Documentation](https://tanstack.com/query/latest)

## 🤝 Contributing

This framework follows the same PRP methodology as the Next.js version. See the web framework's documentation for the development workflow.

## 📄 License

MIT
