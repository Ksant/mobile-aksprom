# nextjs-route-create [route-path] [options: "dynamic"|"parallel"|"intercepting"]

Create a new Next.js App Router route with proper file structure, layouts, and loading states. Follows Next.js 15 conventions and best practices.

## Process

1. **Parse route requirements**:
   - Static route: `/about` → `app/about/page.tsx`
   - Dynamic route: `/posts/[id]` → `app/posts/[id]/page.tsx`
   - Route groups: `/(auth)/login` → `app/(auth)/login/page.tsx`
   - Parallel routes: `@modal` → `app/@modal/page.tsx`

2. **Create route structure**:
   ```
   app/
   └── [route]/
       ├── page.tsx          # Main page component
       ├── layout.tsx        # Optional layout
       ├── loading.tsx       # Loading UI
       ├── error.tsx         # Error boundary
       └── not-found.tsx     # 404 handler
   ```

3. **Page component template**:
   ```typescript
   import { Metadata } from 'next'
   
   export const metadata: Metadata = {
     title: 'Page Title',
     description: 'Page description',
   }
   
   interface PageProps {
     params: Promise<{ id: string }>
     searchParams: Promise<{ [key: string]: string | string[] | undefined }>
   }
   
   export default async function Page({ params, searchParams }: PageProps) {
     const resolvedParams = await params
     const resolvedSearchParams = await searchParams
     
     // Fetch data (this runs on server)
     const data = await fetchData(resolvedParams.id)
     
     return (
       <div>
         {/* Page content */}
       </div>
     )
   }
   ```

4. **Loading state**:
   ```typescript
   import { Skeleton } from '@/components/ui/skeleton'
   
   export default function Loading() {
     return <Skeleton className="w-full h-96" />
   }
   ```

5. **Error boundary**:
   ```typescript
   'use client'
   
   export default function Error({
     error,
     reset,
   }: {
     error: Error & { digest?: string }
     reset: () => void
   }) {
     return (
       <div>
         <h2>Something went wrong!</h2>
         <button onClick={() => reset()}>Try again</button>
       </div>
     )
   }
   ```

6. **Dynamic routes**:
   - Add generateStaticParams for static generation
   - Handle params validation
   - Add proper TypeScript types

7. **Route features**:
   - Parallel routes for modals
   - Intercepting routes for overlays
   - Route groups for organization

## Examples

- `/nextjs-route-create dashboard` - Static route
- `/nextjs-route-create "products/[id]" dynamic` - Dynamic route
- `/nextjs-route-create "@modal/(.)photos/[id]" intercepting` - Modal route

## Validation

1. Route responds correctly
2. Metadata is set properly
3. Loading states work
4. Error boundaries catch errors
5. TypeScript types are correct