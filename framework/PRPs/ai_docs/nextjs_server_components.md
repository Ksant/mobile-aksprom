# Next.js Server Components Best Practices

## Core Concepts

### Server Components (Default)
- Run on the server only
- Can directly access backend resources
- Zero JavaScript sent to client
- Can fetch data without useEffect
- Cannot use browser APIs or event handlers

### When to Use Server Components
```typescript
// ✅ Good - Server Component
export default async function LessonList() {
  const lessons = await prisma.lesson.findMany()
  return <div>{lessons.map(lesson => <LessonCard key={lesson.id} lesson={lesson} />)}</div>
}

// ❌ Bad - Unnecessary Client Component
'use client'
export default function LessonList() {
  const [lessons, setLessons] = useState([])
  useEffect(() => {
    fetch('/api/lessons').then(...)
  }, [])
```

### Client Components ('use client')
Use only when you need:
- useState, useEffect, or other React hooks
- onClick, onChange, or other event handlers
- Browser-only APIs (window, document, localStorage)
- Third-party libraries that use browser APIs

### Data Fetching Patterns

#### Parallel Data Fetching
```typescript
export default async function Dashboard() {
  // These run in parallel
  const [lessons, languages, pendingJobs] = await Promise.all([
    getLessons(),
    getLanguages(),
    getPendingJobs(),
  ])
  
  return <DashboardLayout lessons={lessons} languages={languages} pendingJobs={pendingJobs} />
}
```

#### Sequential When Dependent
```typescript
export default async function LessonContent({ lessonId }: { lessonId: string }) {
  const lesson = await getLesson(lessonId)
  const contents = await getLessonContents(lesson.id) // Needs lesson data
  
  return <LessonContentDisplay lesson={lesson} contents={contents} />
}
```

### Streaming and Suspense
```typescript
import { Suspense } from 'react'

export default function Page() {
  return (
    <div>
      <h1>Lesson Dashboard</h1>
      <Suspense fallback={<LessonListSkeleton />}>
        <LessonList /> {/* Async Server Component */}
      </Suspense>
    </div>
  )
}
```

### Composition Patterns

#### Server wrapping Client
```typescript
// Server Component
export default async function LessonPage({ id }: { id: string }) {
  const lesson = await getLesson(id)
  
  return (
    <div>
      <h1>{lesson.title}</h1>
      <p>{lesson.introduction}</p>
      <GenerateAudioButton lessonContentId={lesson.id} /> {/* Client Component */}
    </div>
  )
}

// Client Component
'use client'
export function GenerateAudioButton({ lessonContentId }: { lessonContentId: string }) {
  // This button would trigger a Server Action, which then triggers an Inngest job
  return <button onClick={() => triggerAudioGeneration(lessonContentId)}>Generate Audio</button>
}
```

### Performance Tips
1. Keep Client Components small and focused
2. Move data fetching to Server Components
3. Use loading.tsx for better UX
4. Implement error.tsx boundaries
5. Leverage Partial Prerendering

### Common Mistakes
- Adding 'use client' unnecessarily
- Fetching data in Client Components
- Large Client Component bundles
- Not utilizing streaming
- Passing non-serializable props
- **Performing long-running tasks directly in Server Components (offload to Inngest).**

---