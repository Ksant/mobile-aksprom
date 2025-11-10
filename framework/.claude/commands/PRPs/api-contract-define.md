# api-contract-define [feature-name]

Define comprehensive API contracts between frontend and backend for Next.js applications. Creates detailed specifications for REST endpoints, request/response schemas, error handling, and type-safe integration patterns using TypeScript and Zod.

## Process

### Phase 1: Requirements Analysis

**Identify API Needs**:
- User-facing features requiring data
- CRUD operations needed
- Real-time requirements
- File upload/download needs
- Third-party integrations

**Define Business Rules**:
- Authentication requirements
- Authorization levels
- Rate limiting needs
- Data validation rules
- Cache strategies

### Phase 2: Contract Definition

Creates structured API contract with:

```typescript
// types/api/[feature].ts

// Request DTOs
export interface CreateUserRequest {
  email: string
  password: string
  name: string
  role?: 'USER' | 'ADMIN'
}

// Response DTOs
export interface UserResponse {
  id: string
  email: string
  name: string
  role: string
  createdAt: string
  updatedAt: string
}

// Error Response
export interface ApiError {
  code: string
  message: string
  details?: Record<string, string[]>
  timestamp: string
}

// Pagination
export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    pageSize: number
    total: number
    totalPages: number
  }
}
```

### Phase 3: Endpoint Specification

```markdown
## API Endpoints

### User Management

#### POST /api/users
Create a new user account.

**Request:**
```typescript
{
  email: string    // Required, valid email
  password: string // Required, min 8 chars
  name: string     // Required, 2-50 chars
}
```

**Response (201):**
```typescript
{
  id: string
  email: string
  name: string
  createdAt: string
}
```

**Errors:**
- 400: Validation error
- 409: Email already exists
- 500: Server error

**Rate Limit:** 5 requests per minute

#### GET /api/users
List all users with pagination.

**Query Parameters:**
- page: number (default: 1)
- limit: number (default: 20, max: 100)
- search?: string
- role?: 'USER' | 'ADMIN'
- sortBy?: 'createdAt' | 'name'
- order?: 'asc' | 'desc'

**Response (200):**
```typescript
{
  data: UserResponse[]
  pagination: {
    page: number
    pageSize: number
    total: number
    totalPages: number
  }
}
```
```

### Phase 4: Validation Schemas

```typescript
// lib/validations/[feature].ts
import { z } from 'zod'

// Request validation
export const createUserSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 
      'Password must contain uppercase, lowercase, and number'),
  name: z.string().min(2).max(50),
  role: z.enum(['USER', 'ADMIN']).optional().default('USER'),
})

export const userQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(20),
  search: z.string().optional(),
  role: z.enum(['USER', 'ADMIN']).optional(),
  sortBy: z.enum(['createdAt', 'name']).optional(),
  order: z.enum(['asc', 'desc']).optional(),
})

// Type inference
export type CreateUserInput = z.infer<typeof createUserSchema>
export type UserQueryInput = z.infer<typeof userQuerySchema>
```

### Phase 5: Integration Requirements

```markdown
## Integration Requirements

### Authentication
- Bearer token in Authorization header
- Token refresh mechanism
- Session management with NextAuth.js

### Error Handling
- Consistent error response format
- Proper HTTP status codes
- Detailed validation errors
- Error tracking integration

### Performance
- Response time < 200ms (p95)
- Implement caching strategy
- Pagination for lists
- Field selection support

### Security
- Input sanitization
- SQL injection prevention (Prisma)
- XSS protection
- CORS configuration
- Rate limiting per endpoint
```

## Output Structure

```markdown
# [Feature] API Contract

## Overview
[Brief description of the API's purpose]

## Authentication
[How requests are authenticated]

## Base URL
- Development: http://localhost:3000/api
- Production: https://api.example.com

## Endpoints

### [Resource] Management

[Detailed endpoint specifications]

## Data Models

[TypeScript interfaces for all DTOs]

## Validation Rules

[Zod schemas for validation]

## Error Codes

| Code | Description | HTTP Status |
|------|-------------|-------------|
| VALIDATION_ERROR | Invalid input | 400 |
| UNAUTHORIZED | Missing auth | 401 |
| FORBIDDEN | No permission | 403 |
| NOT_FOUND | Resource not found | 404 |
| CONFLICT | Resource exists | 409 |
| RATE_LIMITED | Too many requests | 429 |

## Rate Limiting

[Rate limits per endpoint]

## Webhooks (if applicable)

[Webhook specifications]

## Examples

[cURL examples for each endpoint]
```

## Frontend Integration

```typescript
// lib/api/[feature].ts
import { CreateUserInput, UserResponse } from '@/types/api/user'

export async function createUser(data: CreateUserInput): Promise<UserResponse> {
  const response = await fetch('/api/users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${await getToken()}`,
    },
    body: JSON.stringify(data),
  })
  
  if (!response.ok) {
    const error = await response.json()
    throw new ApiError(error)
  }
  
  return response.json()
}
```

## Backend Notes (Next.js)

- Use App Router API routes
- Implement with Server Actions where appropriate
- Leverage middleware for auth/rate limiting
- Use Prisma for type-safe database access
- Return consistent response formats

## Frontend Notes

- Generate TypeScript types from schemas
- Use react-query or SWR for caching
- Implement optimistic updates
- Handle loading/error states
- Use Server Components for initial data

## Quality Checklist

- ✅ All endpoints documented
- ✅ Request/response types defined
- ✅ Validation rules specified
- ✅ Error scenarios covered
- ✅ Authentication detailed
- ✅ Rate limits defined
- ✅ Examples provided
- ✅ Version strategy included

## Examples

- `/api-contract-define user-management`
- `/api-contract-define shopping-cart`
- `/api-contract-define notification-system`
- `/api-contract-define file-upload`

## Next.js Specific Patterns

### API Route Handler
```typescript
// app/api/users/route.ts
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const validated = createUserSchema.parse(body)
    // Implementation
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.flatten() },
        { status: 400 }
      )
    }
  }
}
```

### Server Action Alternative
```typescript
'use server'
export async function createUser(data: CreateUserInput) {
  const validated = createUserSchema.parse(data)
  // Direct database access
  return await prisma.user.create({ data: validated })
}
```

## Type Safety Across Boundaries

```typescript
// Share types between frontend and backend
// types/shared.ts
export type { UserResponse, CreateUserInput } from './api/user'

// Use in both Server and Client Components
import type { UserResponse } from '@/types/shared'
```