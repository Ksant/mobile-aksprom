# Prisma Essential Patterns for Next.js (Language Learning Studio)

## Core Setup (MUST HAVE)

### 1. Prisma Client Singleton
```typescript
// lib/prisma.ts
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

// Optional: Add logging in development
// export const prisma = globalForPrisma.prisma ?? new PrismaClient({
//   log: ['query', 'error', 'warn'],
// })
```

### 2. Basic Schema Structure (LLS Specific)
```prisma
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// Common patterns for EVERY model
model Lesson {
  id          String    @id @default(cuid())
  title       String
  languageId  String
  language    Language  @relation(fields: [languageId], references: [id])
  status      JobStatus @default(PENDING)
  
  contents    LessonContent[]
  video       Video?
  coverImage  Image?    @relation("LessonCover", fields: [coverImageId], references: [id])
  coverImageId String?   @unique

  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  
  @@index([languageId])
}

model LessonContent {
  id        String   @id @default(cuid())
  lesson    Lesson   @relation(fields: [lessonId], references: [id], onDelete: Cascade)
  lessonId  String
  order     Int
  type      String
  text      String   @db.Text
  
  prompt    Prompt?
  audio     Audio?
  image     Image?

  @@index([lessonId])
}

// ... other models like Language, Prompt, Audio, Image, Video, JobStatus enum
```

## Essential Query Patterns

### 1. Basic CRUD Operations
```typescript
// CREATE Lesson
const lesson = await prisma.lesson.create({
  data: {
    title: 'My First Lesson',
    languageId: 'some-lang-id',
  },
})

// READ - Single Lesson with content
const lesson = await prisma.lesson.findUnique({
  where: { id: lessonId },
  include: { contents: { include: { audio: true, image: true } } },
})

// READ - Multiple Lessons with pagination
const lessons = await prisma.lesson.findMany({
  skip: (page - 1) * pageSize,
  take: pageSize,
  orderBy: { createdAt: 'desc' },
  where: { language: { code: 'en' } },
})

// UPDATE Lesson status
const updatedLesson = await prisma.lesson.update({
  where: { id: lessonId },
  data: { status: 'PROCESSING' },
})

// DELETE Lesson
const deletedLesson = await prisma.lesson.delete({
  where: { id: lessonId },
})
```

### 2. Relations - The Right Way
```typescript
// ALWAYS use include/select to avoid N+1
// ✅ GOOD - Single query for lesson with its contents
const lesson = await prisma.lesson.findUnique({
  where: { id: lessonId },
  include: {
    contents: {
      orderBy: { order: 'asc' },
      include: { audio: true, image: true, prompt: true },
    },
    language: true,
    video: true,
  },
})

// ✅ BETTER - Select only needed fields for lesson list
const lessons = await prisma.lesson.findMany({
  select: {
    id: true,
    title: true,
    status: true,
    language: { select: { name: true } },
    createdAt: true,
  },
  orderBy: { createdAt: 'desc' },
})
```

### 3. Filtering & Searching
```typescript
// Filter lessons by language and status
const lessons = await prisma.lesson.findMany({
  where: {
    language: { code: 'en' },
    status: 'COMPLETED',
    title: { contains: searchTerm, mode: 'insensitive' },
  },
})

// Date filtering
const recentLessons = await prisma.lesson.findMany({
  where: {
    createdAt: {
      gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // Last 7 days
    },
  },
})
```

### 4. Aggregations & Grouping
```typescript
// Count completed lessons
const completedLessonCount = await prisma.lesson.count({
  where: { status: 'COMPLETED' },
})

// Group lessons by language
const lessonsByLanguage = await prisma.lesson.groupBy({
  by: ['languageId'],
  _count: { id: true },
  where: { status: 'COMPLETED' },
})
```

### 5. Transactions (Critical for Data Integrity)
```typescript
// Example: Create a lesson and its initial content parts in one transaction
const result = await prisma.$transaction(async (tx) => {
  const lesson = await tx.lesson.create({
    data: { title: 'New Lesson', languageId: 'some-lang-id' },
  })
  
  const content1 = await tx.lessonContent.create({
    data: { lessonId: lesson.id, order: 1, type: 'INTRODUCTION', text: 'Intro text' },
  })
  
  const content2 = await tx.lessonContent.create({
    data: { lessonId: lesson.id, order: 2, type: 'PHRASE', text: 'Hello World' },
  })
  
  return { lesson, content1, content2 }
})

// Parallel transactions (when independent)
const [lessons, languages] = await prisma.$transaction([
  prisma.lesson.findMany(),
  prisma.language.findMany(),
])
```

## Performance Patterns

### 1. Pagination (MUST USE for lists)
```typescript
interface PaginationParams {
  page: number
  pageSize: number
}

async function getPaginatedLessons({ page, pageSize }: PaginationParams) {
  const [lessons, total] = await prisma.$transaction([
    prisma.lesson.findMany({
      skip: (page - 1) * pageSize,
      take: pageSize,
      orderBy: { createdAt: 'desc' },
      include: { language: true },
    }),
    prisma.lesson.count(),
  ])
  
  return {
    lessons,
    pagination: {
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
    },
  }
}
```

### 2. Cursor-based Pagination (for infinite scroll)
```typescript
async function getLessonsWithCursor(cursor?: string, take = 10) {
  const lessons = await prisma.lesson.findMany({
    take: take + 1, // Take one extra to know if there's more
    cursor: cursor ? { id: cursor } : undefined,
    orderBy: { createdAt: 'desc' },
  })
  
  const hasMore = lessons.length > take
  const items = hasMore ? lessons.slice(0, -1) : lessons
  const nextCursor = hasMore ? items[items.length - 1].id : null
  
  return { items, nextCursor, hasMore }
}
```

### 3. Optimistic Locking (if concurrent updates are a concern)
```typescript
model Lesson {
  id      String @id @default(cuid())
  title   String
  version Int    @default(0)
}

// Update with version check
async function updateLessonOptimistic(id: string, data: any, version: number) {
  try {
    return await prisma.lesson.update({
      where: { 
        id,
        version, // Only update if version matches
      },
      data: {
        ...data,
        version: { increment: 1 },
      },
    })
  } catch (error) {
    if (error.code === 'P2025') {
      throw new Error('Lesson was modified by another process')
    }
    throw error
  }
}
```

## Common Patterns for Next.js

### 1. Server Components Data Fetching
```typescript
// app/lessons/page.tsx
export default async function LessonsPage() {
  // Direct database access in Server Components
  const lessons = await prisma.lesson.findMany({
    include: { 
      language: { select: { name: true } },
    },
    orderBy: { createdAt: 'desc' },
    take: 20,
  })
  
  return <LessonList lessons={lessons} />
}
```

### 2. Server Actions with Prisma (Triggering Inngest)
```typescript
'use server'

import { inngest } from '@/inngest/client'

export async function createLesson(formData: FormData) {
  const title = formData.get('title') as string
  const languageId = formData.get('languageId') as string
  
  try {
    const lesson = await prisma.lesson.create({
      data: { title, languageId, status: 'PENDING' },
    })
    
    // Trigger Inngest event for background generation
    await inngest.send({
      name: 'lesson.generate.requested',
      data: { lessonId: lesson.id, title: lesson.title, languageId: lesson.languageId },
    })

    revalidatePath('/lessons')
    return { success: true, lesson }
  } catch (error) {
    return { success: false, error: 'Failed to create lesson' }
  }
}
```

### 3. Soft Deletes Pattern (if needed for lessons/content)
```prisma
model Lesson {
  id        String    @id @default(cuid())
  title     String
  deletedAt DateTime?
  
  @@index([deletedAt])
}
```

```typescript
// Soft delete
await prisma.lesson.update({
  where: { id },
  data: { deletedAt: new Date() },
})

// Query only active
const activeLessons = await prisma.lesson.findMany({
  where: { deletedAt: null },
})

// Include deleted
const allLessons = await prisma.lesson.findMany()
```

### 4. Full-Text Search (if needed for lesson content)
```prisma
model LessonContent {
  id      String @id @default(cuid())
  text    String
  
  @@fulltext([text]) // PostgreSQL requires extension
}
```

```typescript
const searchResults = await prisma.lessonContent.findMany({
  where: {
    text: { search: searchTerm },
  },
})
```

## Error Handling

```typescript
import { Prisma } from '@prisma/client'

async function handlePrismaOperation() {
  try {
    // Prisma operation
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      switch (error.code) {
        case 'P2002':
          // Unique constraint violation
          return { error: 'This record already exists' }
        case 'P2025':
          // Record not found
          return { error: 'Record not found' }
        case 'P2003':
          // Foreign key constraint
          return { error: 'Related record not found' }
        default:
          return { error: 'Database error' }
      }
    }
    throw error
  }
}
```

## Best Practices Checklist

1.  ✅ Always use singleton pattern for PrismaClient
2.  ✅ Include timestamps on every model
3.  ✅ Index foreign keys and commonly queried fields
4.  ✅ Use transactions for related operations
5.  ✅ Select only needed fields to reduce payload
6.  ✅ Handle Prisma errors gracefully
7.  ✅ Use pagination for lists
8.  ✅ Avoid N+1 queries with proper includes
9.  ✅ Use `@db.Text` for long strings
10. ✅ Consider soft deletes for important data
11. ✅ **Server Actions should be thin and primarily trigger Inngest events for heavy lifting.**
12. ✅ **Inngest functions should update lesson/content status in DB to reflect progress.**

---