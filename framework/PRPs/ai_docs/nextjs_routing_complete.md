# Next.js App Router - Complete Routing Guide

## Essential Routing Concepts (MUST KNOW)

### File-based Routing Structure
```
app/
├── page.tsx              # / (root route)
├── layout.tsx            # Root layout (required)
├── loading.tsx           # Loading UI
├── error.tsx            # Error boundary
├── not-found.tsx        # 404 page
├── lessons/
│   ├── page.tsx         # /lessons (list of lessons)
│   ├── [id]/
│   │   └── page.tsx     # /lessons/[id] (dynamic lesson detail)
│   └── [...slug]/       # Catch-all for future use
│       └── page.tsx     
```

### Special Files Priority Order
1.  `layout.tsx` - Wraps page and children
2.  `template.tsx` - Like layout but recreates on navigation
3.  `error.tsx` - Error boundary
4.  `loading.tsx` - Loading UI
5.  `not-found.tsx` - 404 handling
6.  `page.tsx` - Route content

## Core Patterns

### 1. Basic Routes
```typescript
// app/page.tsx - Home page (/)
export default function HomePage() {
  return <h1>Welcome to Language Learning Studio</h1>
}

// app/lessons/page.tsx - Lessons list page (/lessons)
export default function LessonsPage() {
  return <h1>Your Lessons</h1>
}
```

### 2. Dynamic Routes
```typescript
// app/lessons/[id]/page.tsx
interface PageProps {
  params: Promise<{ id: string }>
}

export default async function LessonPage({ params }: PageProps) {
  const { id } = await params // Next.js 15 - await params!
  const lesson = await getLesson(id) // Fetch lesson details
  
  return <h1>{lesson.title}</h1>
}

// generateStaticParams can be used if lessons are pre-generated and known at build time
// export async function generateStaticParams() {
//   const lessons = await getLessons()
//   return lessons.map((lesson) => ({
//     id: lesson.id,
//   }))
// }
```

### 3. Nested Layouts
```typescript
// app/layout.tsx - Root layout (REQUIRED)
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Header /> {/* Example: Global header */}
        <main>{children}</main>
        <Footer /> {/* Example: Global footer */}
      </body>
    </html>
  )
}

// app/lessons/layout.tsx - Nested layout for lesson-related pages
// export default function LessonsLayout({
//   children,
// }: {
//   children: React.ReactNode
// }) {
//   return (
//     <div className="flex">
//       <LessonsSidebar />
//       <div className="flex-1">{children}</div>
//     </div>
//   )
// }
```

### 4. Route Groups (less critical without auth/admin)
```typescript
// app/(public)/layout.tsx - Shared layout for public pages
// Routes: /about, /contact, /pricing
// export default function PublicLayout({
//   children,
// }: {
//   children: React.ReactNode
// }) {
//   return (
//     <div className="public-container">
//       {children}
//     </div>
//   )
// }
```

### 5. Parallel Routes (for modals/sidebars)
```typescript
// app/dashboard/@stats/page.tsx
// app/dashboard/@charts/page.tsx
// app/dashboard/layout.tsx
// export default function DashboardLayout({
//   children,
//   stats,
//   charts,
// }: {
//   children: React.ReactNode
//   stats: React.ReactNode
//   charts: React.ReactNode
// }) {
//   return (
//     <div className="flex">
//       <LessonsSidebar />
//       <div className="flex-1">{children}</div>
//     </div>
//   )
// }
```

### 6. Intercepting Routes (for modals/overlays)
```typescript
// app/@modal/(.)photos/[id]/page.tsx - Modal overlay
// app/photos/[id]/page.tsx - Full page
// export default function PhotoModal({ params }: { params: { id: string } }) {
//   return (
//     <Modal>
//       <Photo id={params.id} />
//     </Modal>
//   )
// }
```

### 7. Loading States
```typescript
// app/lessons/loading.tsx
import { Skeleton } from "@/components/ui/skeleton"

export default function LessonsLoading() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-8 w-1/3" />
      <Skeleton className="h-64 w-full" />
    </div>
  )
}
```

### 8. Error Handling
```typescript
// app/lessons/error.tsx
'use client' // Error boundaries must be Client Components

export default function LessonsError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="error-container">
      <h2>Something went wrong!</h2>
      <p>{error.message}</p>
      <button onClick={reset}>Try again</button>
    </div>
  )
}
```

## Navigation Patterns

### Link Component
```typescript
import Link from 'next/link'

// Basic link
<Link href="/lessons">Lessons</Link>

// Dynamic link
<Link href={`/lessons/${lesson.id}`}>
  {lesson.title}
</Link>

// With query params
// <Link 
//   href={{
//     pathname: '/lessons',
//     query: { language: 'en' },
//   }}
// >
//   English Lessons
// </Link>

// Prefetch control
// <Link href="/heavy-page" prefetch={false}>
//   Heavy Page
// </Link>
```

### Programmatic Navigation
```typescript
'use client'
import { useRouter, usePathname, useSearchParams } from 'next/navigation'

export function NavigationExample() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const handleNavigation = () => {
    // Push new route
    router.push('/lessons')
    
    // Replace current route
    router.replace('/')
    
    // Go back
    router.back()
    
    // Refresh current route (useful for updating data after Inngest job completion)
    router.refresh()
    
    // Prefetch route
    router.prefetch('/lessons/new')
  }

  return (
    <div>
      <p>Current path: {pathname}</p>
      <p>Search: {searchParams.get('q')}</p>
    </div>
  )
}
```

## Metadata & SEO (Not a focus for this template)

This template is designed without a focus on SEO. Therefore, `metadata` exports are generally omitted from `page.tsx` and `layout.tsx` files.

## Route Handlers (API Routes)

### Basic API Route
```typescript
// app/api/lessons/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const lessons = await getLessons() // Fetch lessons from DB
  return NextResponse.json(lessons)
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  // This might trigger an Inngest event for lesson creation
  const lesson = await createLesson(body) 
  return NextResponse.json(lesson, { status: 201 })
}
```

### Dynamic API Route
```typescript
// app/api/lessons/[id]/route.ts
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const lesson = await getLesson(id)
  
  if (!lesson) {
    return NextResponse.json(
      { error: 'Lesson not found' },
      { status: 404 }
    )
  }
  
  return NextResponse.json(lesson)
}
```

## Common Patterns & Best Practices

### 1. Protected Routes (Not applicable for this template)

This template does not include authentication or protected routes. All content is assumed to be publicly accessible or controlled by other means.

### 2. Breadcrumbs
```typescript
// components/breadcrumbs.tsx
'use client'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

export function Breadcrumbs() {
  const pathname = usePathname()
  const paths = pathname.split('/').filter(Boolean)
  
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex space-x-2">
        <li><Link href="/">Home</Link></li>
        {paths.map((path, index) => {
          const href = `/${paths.slice(0, index + 1).join('/')}`
          const isLast = index === paths.length - 1
          
          return (
            <li key={path}>
              <span>/</span>
              {isLast ? (
                <span>{path}</span>
              ) : (
                <Link href={href}>{path}</Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
```

### 3. Active Link
```typescript
'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

export function NavLink({ href, children, className }: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  const pathname = usePathname()
  const isActive = pathname === href
  
  return (
    <Link
      href={href}
      className={cn(
        className,
        isActive && 'font-bold text-primary'
      )}
    >
      {children}
    </Link>
  )
}
```

## Route Optimization

### 1. Static Generation
```typescript
// Force static generation
export const dynamic = 'force-static'
export const revalidate = 3600 // Revalidate every hour
```

### 2. Dynamic Rendering
```typescript
// Force dynamic rendering
export const dynamic = 'force-dynamic'
```

### 3. Partial Prerendering
```typescript
// Enable PPR (experimental)
export const experimental_ppr = true
```

## Common Gotchas

1.  **Always await params and searchParams in Next.js 15**
2.  **Error boundaries must be Client Components**
3.  **Loading.tsx doesn't receive props**
4.  **Layouts don't re-render on navigation**
5.  **Route groups don't affect URLs**
6.  **API routes can't be in route groups**
7.  **Long-running tasks should be offloaded to Inngest background jobs, not directly in API routes or Server Actions.**

---