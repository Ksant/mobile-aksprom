# Server Actions & Forms - Complete Guide (with Inngest Integration)

## Core Concepts

Server Actions are async functions that run on the server and can be called directly from Client or Server Components. In this template, they are primarily used to **initiate background jobs via Inngest**.

### Key Benefits
- No API routes needed for form submissions
- Type-safe from client to server
- Progressive enhancement (works without JS)
- Built-in CSRF protection
- Automatic request deduplication
- **Seamless integration with Inngest for offloading heavy tasks**

## Basic Server Action Pattern (Triggering Inngest)

### 1. Simple Server Action
```typescript
// server/actions/lesson.ts
'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { inngest } from '@/inngest/client'

export async function createLesson(formData: FormData) {
  // Get form values
  const title = formData.get('title') as string
  const languageId = formData.get('languageId') as string
  
  // Create initial lesson record in DB (e.g., with PENDING status)
  const lesson = await prisma.lesson.create({
    data: { title, languageId, status: 'PENDING' },
  })
  
  // Trigger Inngest event for background generation
  await inngest.send({
    name: 'lesson.generate.requested',
    data: { lessonId: lesson.id, title: lesson.title, languageId: lesson.languageId },
  })
  
  // Revalidate cache to show the new PENDING lesson in UI
  revalidatePath('/lessons')
  
  // Optional: redirect to lesson detail page
  redirect(`/lessons/${lesson.id}`)
}
```

### 2. With Validation (Recommended Pattern)
```typescript
'use server'

import { z } from 'zod'
import { inngest } from '@/inngest/client'

const createLessonSchema = z.object({
  title: z.string().min(2).max(100),
  languageId: z.string().min(1), // Assuming languageId is a string UUID/cuid
})

export async function createLesson(prevState: any, formData: FormData) {
  try {
    // Validate input
    const validatedFields = createLessonSchema.parse({
      title: formData.get('title'),
      languageId: formData.get('languageId'),
    })
    
    // Create initial lesson record in DB
    const lesson = await prisma.lesson.create({
      data: { ...validatedFields, status: 'PENDING' },
    })
    
    // Trigger Inngest event
    await inngest.send({
      name: 'lesson.generate.requested',
      data: { lessonId: lesson.id, title: lesson.title, languageId: lesson.languageId },
    })

    revalidatePath('/lessons')
    
    return {
      success: true,
      message: 'Lesson creation initiated successfully',
      data: lesson,
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        errors: error.flatten().fieldErrors,
        message: 'Validation failed',
      }
    }
    
    console.error('Error creating lesson:', error)
    return {
      success: false,
      message: 'Failed to initiate lesson creation',
    }
  }
}
```

## Form Patterns

### 1. Basic Form with Server Action
```typescript
// app/lessons/page.tsx
import { createLesson } from '@/server/actions/lesson'

export default function LessonsPage() {
  return (
    <form action={createLesson}>
      <input name="title" type="text" required />
      <input name="languageId" type="text" required /> {/* Or a select input */}
      <button type="submit">Create Lesson</button>
    </form>
  )
}
```

### 2. Form with useActionState (Recommended)
```typescript
'use client'

import { useActionState } from 'react'
import { useRouter } from 'next/navigation'
import { createLesson } from '@/server/actions/lesson'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'

const initialState = {
  success: false,
  message: '',
  errors: {},
}

export function CreateLessonForm() {
  const router = useRouter()
  const [state, formAction, isPending] = useActionState(
    createLesson,
    initialState
  )
  
  // Handle successful initiation (not completion) of the background job
  React.useEffect(() => {
    if (state.success && state.data) {
      // Optionally redirect or show a toast
      router.push(`/lessons/${state.data.id}`)
      router.refresh() // Refresh data to show new PENDING lesson
    }
  }, [state.success, state.data, router])

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <Label htmlFor="title">Lesson Title</Label>
        <Input
          id="title"
          name="title"
          type="text"
          required
          aria-describedby="title-error"
        />
        {state.errors?.title && (
          <p id="title-error" className="text-sm text-destructive">
            {state.errors.title[0]}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="languageId">Language</Label>
        <Input
          id="languageId"
          name="languageId"
          type="text"
          required
          aria-describedby="language-error"
        />
        {state.errors?.languageId && (
          <p id="language-error" className="text-sm text-destructive">
            {state.errors.languageId[0]}
          </p>
        )}
      </div>
      
      {state.message && (
        <Alert variant={state.success ? "default" : "destructive"}>
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      )}
      
      <Button type="submit" disabled={isPending}>
        {isPending ? 'Initiating...' : 'Create Lesson'}
      </Button>
    </form>
  )
}
```

### 3. With React Hook Form + Server Actions
```typescript
'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { createLesson } from '@/server/actions/lesson'
import { useRouter } from 'next/navigation'
import { useToast } from '@/components/ui/use-toast'

const formSchema = z.object({
  title: z.string().min(1).max(100),
  languageId: z.string().min(1),
})

type FormData = z.infer<typeof formSchema>

export function CreateLessonFormRHF() {
  const router = useRouter()
  const { toast } = useToast()
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      languageId: '',
    },
  })
  
  async function onSubmit(data: FormData) {
    const formData = new FormData()
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value.toString())
    })
    
    const result = await createLesson(formData)
    
    if (result.success) {
      toast({
        title: 'Success',
        description: 'Lesson creation initiated successfully',
      })
      router.push(`/lessons/${result.data.id}`)
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.message,
      })
    }
  }
  
  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      {/* Form fields using shadcn/ui components */}
    </form>
  )
}
```

## Advanced Patterns

### 1. Optimistic Updates
```typescript
'use client'

import { useOptimistic } from 'react'
import { createLesson } from '@/server/actions/lesson'
import { Lesson, JobStatus } from '@prisma/client'

export function LessonList({ lessons }: { lessons: Lesson[] }) {
  const [optimisticLessons, addOptimisticLesson] = useOptimistic(
    lessons,
    (state, newLesson: Lesson) => [...state, newLesson] // Add new lesson optimistically
  )
  
  async function handleCreate(formData: FormData) {
    const tempLesson: Lesson = {
      id: `temp-${Date.now()}`,
      title: formData.get('title') as string,
      languageId: formData.get('languageId') as string,
      status: JobStatus.PENDING, // Optimistically show pending status
      errorMessage: null,
      coverImageId: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      // Add other fields as needed for optimistic display
    }

    addOptimisticLesson(tempLesson)
    await createLesson(formData) // Call Server Action which triggers Inngest
  }
  
  return (
    <div>
      {optimisticLessons.map((lesson) => (
        <LessonCard
          key={lesson.id}
          lesson={lesson}
          isOptimistic={lesson.id.startsWith('temp-')}
        />
      ))}
    </div>
  )
}
```

### 2. File Upload with Server Actions (Triggering Inngest for processing)
```typescript
'use server'

import { writeFile } from 'fs/promises'
import { join } from 'path'
import { inngest } from '@/inngest/client'

export async function uploadFile(formData: FormData) {
  const file = formData.get('file') as File
  
  if (!file || file.size === 0) {
    return { success: false, error: 'No file provided' }
  }
  
  // Validate file type
  const allowedTypes = ['audio/mpeg', 'audio/wav', 'video/mp4']
  if (!allowedTypes.includes(file.type)) {
    return { success: false, error: 'Invalid file type' }
  }
  
  // Save file temporarily (or directly to cloud storage)
  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)
  
  const filename = `${Date.now()}-${file.name}`
  const tempPath = join(process.cwd(), 'tmp', filename) // Save to a temporary directory
  
  await writeFile(tempPath, buffer)
  
  // Create a record in DB for the uploaded file
  const uploadedFileRecord = await prisma.uploadedFile.create({
    data: {
      filename,
      originalName: file.name,
      mimeType: file.type,
      size: file.size,
      tempPath: tempPath, // Store temp path for Inngest function
    },
  })

  // Trigger Inngest event for background processing
  await inngest.send({
    name: 'file.uploaded',
    data: { fileId: uploadedFileRecord.id, tempPath: tempPath, mimeType: file.type },
  })
  
  return { success: true, data: uploadedFileRecord }
}

// Client component
export function UploadForm() {
  const [state, formAction, isPending] = useActionState(uploadFile, {}) // Assuming uploadFile returns { success: boolean, error?: string }
  
  return (
    <form action={formAction}>
      <input
        type="file"
        name="file"
        accept="audio/*,video/*"
        required
      />
      <button type="submit" disabled={isPending}>
        {isPending ? 'Uploading...' : 'Upload'}
      </button>
      {state.error && <p className="text-red-500">{state.error}</p>}
    </form>
  )
}
```

### 3. Multi-step Form with Server Actions (Each step triggers an Inngest event or updates DB)
```typescript
'use server'

// Step 1: Basic info
export async function saveLessonStep1(formData: FormData) {
  const data = {
    title: formData.get('title'),
    languageId: formData.get('languageId'),
  }
  
  // Save to DB or temporary storage
  const lesson = await prisma.lesson.create({ data: { ...data, status: 'DRAFT' } })
  
  // Optionally trigger Inngest event for initial processing
  // await inngest.send({ name: 'lesson.draft.created', data: { lessonId: lesson.id } })

  redirect(`/lessons/${lesson.id}/step2`)
}

// Step 2: Add content parts
export async function saveLessonStep2(lessonId: string, formData: FormData) {
  const contentText = formData.get('contentText') as string
  const contentType = formData.get('contentType') as string

  const lessonContent = await prisma.lessonContent.create({
    data: {
      lessonId,
      text: contentText,
      type: contentType,
      order: 1, // Determine order dynamically
    },
  })

  // Trigger Inngest event for content processing (e.g., audio generation)
  await inngest.send({
    name: 'lesson.content.added',
    data: { lessonContentId: lessonContent.id, text: lessonContent.text, languageId: lessonContent.lesson.languageId },
  })

  redirect(`/lessons/${lessonId}/step3`)
}

// Final submission (triggers full generation pipeline)
export async function finalizeLesson(lessonId: string) {
  await prisma.lesson.update({
    where: { id: lessonId },
    data: { status: 'PENDING' },
  })

  await inngest.send({
    name: 'lesson.generate.requested',
    data: { lessonId: lessonId },
  })

  redirect(`/lessons/${lessonId}`)
}
```

## Error Handling Patterns

### 1. Comprehensive Error Handling
```typescript
'use server'

import { Prisma } from '@prisma/client'

export async function updateLesson(id: string, formData: FormData) {
  try {
    const lesson = await prisma.lesson.update({
      where: { id },
      data: {
        title: formData.get('title') as string,
      },
    })
    
    revalidatePath(`/lessons/${id}`)
    return { success: true, data: lesson }
    
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2025') {
        return { success: false, error: 'Lesson not found' }
      }
    }
    
    console.error('Update lesson error:', error)
    return { success: false, error: 'An unexpected error occurred' }
  }
}
```

## Best Practices

1.  **Always validate input** - Use Zod for schema validation.
2.  **Return consistent response shapes** - Success/error patterns.
3.  **Use revalidatePath/revalidateTag** - Update cache after mutations (especially after Inngest job initiation).
4.  **Handle errors gracefully** - Specific error messages.
5.  **Implement proper authentication (for Inngest webhooks/API keys if exposed).**
6.  **Use FormData for progressive enhancement** - Works without JS.
7.  **Consider optimistic updates** - Better UX for slow operations.
8.  **Rate limit sensitive actions** - Prevent abuse.
9.  **Server Actions should be thin and primarily trigger Inngest events for heavy lifting.**

## Common Gotchas

1.  **Server Actions must be async functions**.
2.  **'use server' must be at the top of the file or function**.
3.  **Cannot pass functions as props to Server Actions**.
4.  **FormData values are always strings or Files**.
5.  **Server Actions have a 1MB default size limit (consider file uploads to cloud storage first).**
6.  **Cookies and headers are read-only in Server Actions**.
7.  **Inngest functions are asynchronous and do not directly return values to the client. Use database updates and polling/webhooks for status updates.**

---