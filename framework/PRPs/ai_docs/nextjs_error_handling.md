# Next.js Error Handling - Complete Guide

## Error Handling Hierarchy

Next.js uses a hierarchical system for error handling:
1.  **try/catch** in your code
2.  **error.tsx** boundaries
3.  **global-error.tsx** (root errors)
4.  **not-found.tsx** (404 errors)

## Error Boundaries (error.tsx)

### Basic Error Boundary
```typescript
// app/dashboard/error.tsx
'use client' // Error components must be Client Components

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <h2 className="text-2xl font-bold">Something went wrong!</h2>
      <p className="mt-2 text-gray-600">{error.message}</p>
      <button
        onClick={reset}
        className="mt-4 rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
      >
        Try again
      </button>
    </div>
  )
}
```

### Production-Ready Error Boundary
```typescript
'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { AlertCircle } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log error to error reporting service
    console.error('Error boundary caught:', error)
    
    // Send to error tracking (e.g., Sentry)
    if (typeof window !== 'undefined' && window.Sentry) {
      window.Sentry.captureException(error)
    }
  }, [error])

  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center p-4">
      <div className="text-center">
        <AlertCircle className="mx-auto h-12 w-12 text-destructive" />
        <h1 className="mt-4 text-2xl font-bold">Oops! Something went wrong</h1>
        <p className="mt-2 text-muted-foreground">
          {process.env.NODE_ENV === 'development' 
            ? error.message 
            : 'An unexpected error occurred. Please try again.'}
        </p>
        {error.digest && (
          <p className="mt-1 text-sm text-muted-foreground">
            Error ID: {error.digest}
          </p>
        )}
        <div className="mt-6 flex gap-4 justify-center">
          <Button onClick={reset}>Try again</Button>
          <Button variant="outline" onClick={() => window.location.href = '/'}>
            Go home
          </Button>
        </div>
      </div>
    </div>
  )
}
```

### Global Error Boundary
```typescript
// app/global-error.tsx
'use client'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html>
      <body>
        <div className="flex min-h-screen items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold">500</h1>
            <p className="mt-2">Something went wrong!</p>
            <button
              onClick={reset}
              className="mt-4 rounded bg-blue-500 px-4 py-2 text-white"
            >
              Try again
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}
```

## Not Found Handling

### Page-level not-found.tsx
```typescript
// app/blog/[slug]/not-found.tsx
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-2 text-xl">Blog post not found</p>
      <p className="mt-1 text-muted-foreground">
        The blog post you're looking for doesn't exist.
      </p>
      <Button asChild className="mt-4">
        <Link href="/blog">Back to blog</Link>
      </Button>
    </div>
  )
}
```

### Triggering Not Found
```typescript
// app/blog/[slug]/page.tsx
import { notFound } from 'next/navigation'

export default async function BlogPost({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug)
  
  if (!post) {
    notFound() // Renders the nearest not-found.tsx
  }
  
  return <Article post={post} />
}
```

## Server Component Error Handling

### Data Fetching Errors
```typescript
// app/products/page.tsx
async function getProducts() {
  try {
    const products = await prisma.product.findMany()
    return { products, error: null }
  } catch (error) {
    console.error('Failed to fetch products:', error)
    return { products: [], error: 'Failed to load products' }
  }
}

export default async function ProductsPage() {
  const { products, error } = await getProducts()
  
  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    )
  }
  
  return <ProductList products={products} />
}
```

### With Error Boundary Fallback
```typescript
// Throw to trigger error.tsx
export default async function ProductsPage() {
  const products = await prisma.product.findMany()
    .catch((error) => {
      console.error('Database error:', error)
      throw new Error('Failed to load products')
    })
  
  return <ProductList products={products} />
}
```

## Server Actions Error Handling

### Comprehensive Error Handling
```typescript
'use server'

import { z } from 'zod'
import { Prisma } from '@prisma/client'

const createProductSchema = z.object({
  name: z.string().min(1).max(100),
  price: z.number().positive(),
  stock: z.number().int().min(0),
})

export async function createProduct(prevState: any, formData: FormData) {
  try {
    // Validate input
    const data = createProductSchema.parse({
      name: formData.get('name'),
      price: parseFloat(formData.get('price') as string),
      stock: parseInt(formData.get('stock') as string),
    })
    
    // Create product
    const product = await prisma.product.create({ data })
    
    revalidatePath('/products')
    
    return {
      success: true,
      message: 'Product created successfully',
      data: product,
    }
    
  } catch (error) {
    // Zod validation errors
    if (error instanceof z.ZodError) {
      return {
        success: false,
        errors: error.flatten().fieldErrors,
        message: 'Validation failed',
      }
    }
    
    // Prisma errors
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2002') {
        return {
          success: false,
          message: 'A product with this name already exists',
          errors: { name: ['Name must be unique'] },
        }
      }
    }
    
    // Unknown errors
    console.error('Unexpected error:', error)
    return {
      success: false,
      message: 'An unexpected error occurred',
    }
  }
}
```

## API Routes Error Handling

### Structured API Errors
```typescript
// app/api/products/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

// Error response helper
function errorResponse(message: string, status: number, errors?: any) {
  return NextResponse.json(
    {
      error: message,
      ...(errors && { errors }),
      timestamp: new Date().toISOString(),
    },
    { status }
  )
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate
    const schema = z.object({
      name: z.string(),
      price: z.number(),
    })
    
    const data = schema.parse(body)
    
    // Create product
    const product = await prisma.product.create({ data })
    
    return NextResponse.json(product, { status: 201 })
    
  } catch (error) {
    if (error instanceof z.ZodError) {
      return errorResponse(
        'Validation failed',
        400,
        error.flatten().fieldErrors
      )
    }
    
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      return errorResponse('Database error', 400)
    }
    
    console.error('API error:', error)
    return errorResponse('Internal server error', 500)
  }
}
```

## Client Component Error Handling

### With Error State
```typescript
'use client'

import { useState } from 'react'
import { Alert, AlertDescription } from '@/components/ui/alert'

export function ProductForm() {
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  
  async function handleSubmit(formData: FormData) {
    setError(null)
    setIsLoading(true)
    
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        body: formData,
      })
      
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to create product')
      }
      
      // Success handling
      router.push('/products')
      
    } catch (error) {
      setError(error instanceof Error ? error.message : 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }
  
  return (
    <form action={handleSubmit}>
      {error && (
        <Alert variant="destructive" className="mb-4">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      {/* Form fields */}
    </form>
  )
}
```

### With Toast Notifications
```typescript
'use client'

import { useToast } from '@/components/ui/use-toast'

export function ProductActions({ product }: { product: Product }) {
  const { toast } = useToast()
  
  async function handleDelete() {
    try {
      const result = await deleteProduct(product.id)
      
      if (result.success) {
        toast({
          title: 'Success',
          description: 'Product deleted successfully',
        })
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error || 'Failed to delete product',
        })
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'An unexpected error occurred',
      })
    }
  }
  
  return <Button onClick={handleDelete}>Delete</Button>
}
```

## Error Monitoring & Logging

### Development vs Production
```typescript
// lib/error-handler.ts
export function logError(error: Error, context?: any) {
  if (process.env.NODE_ENV === 'development') {
    console.error('Error:', error)
    console.error('Context:', context)
  } else {
    // Send to error tracking service
    // Sentry, LogRocket, etc.
  }
}
```

### Custom Error Classes
```typescript
// lib/errors.ts
export class AppError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode: number = 500
  ) {
    super(message)
    this.name = 'AppError'
  }
}

export class ValidationError extends AppError {
  constructor(message: string, public errors?: any) {
    super(message, 'VALIDATION_ERROR', 400)
  }
}

export class AuthenticationError extends AppError {
  constructor(message: string = 'Authentication required') {
    super(message, 'AUTHENTICATION_ERROR', 401)
  }
}

export class AuthorizationError extends AppError {
  constructor(message: string = 'Insufficient permissions') {
    super(message, 'AUTHORIZATION_ERROR', 403)
  }
}

// Usage
// if (!session) {
//   throw new AuthenticationError()
// }

// if (session.user.role !== 'ADMIN') {
//   throw new AuthorizationError('Admin access required')
// }
```

## Best Practices

1.  **Always handle errors at the appropriate level**
    - Component level for UI errors
    - Page level for data fetching
    - Global for app-wide issues

2.  **Provide helpful error messages**
    - User-friendly in production
    - Detailed in development

3.  **Log errors appropriately**
    - Console in development
    - Error tracking in production

4.  **Use proper HTTP status codes**
    - 400 for client errors
    - 500 for server errors

5.  **Implement retry mechanisms**
    - For transient failures
    - With exponential backoff

6.  **Test error scenarios**
    - Unit tests for error cases
    - E2E tests for error flows

7.  **Monitor errors in production**
    - Set up error tracking
    - Create alerts for critical errors

## Common Patterns

### Loading and Error States
```typescript
export default async function DataPage() {
  const { data, error } = await fetchData()
  
  if (error) {
    return <ErrorState error={error} />
  }
  
  if (!data) {
    return <EmptyState />
  }
  
  return <DataDisplay data={data} />
}
```

### Retry with Exponential Backoff
```typescript
async function fetchWithRetry(url: string, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url)
      if (response.ok) return response.json()
      throw new Error(`HTTP ${response.status}`)
    } catch (error) {
      if (i === retries - 1) throw error
      await new Promise(resolve => setTimeout(resolve, 2 ** i * 1000))
    }
  }
}
```

---