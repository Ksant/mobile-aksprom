# nextjs-server-action [action-name] [model: prisma-model-name]

Create a type-safe Server Action with Prisma integration, proper validation, and error handling. Follows Next.js best practices for data mutations.

## Process

1. **Create action file** in `server/actions/[model]/`:
   ```typescript
   'use server'
   
   import { revalidatePath } from 'next/cache'
   import { redirect } from 'next/navigation'
   import { z } from 'zod'
   import { prisma } from '@/lib/prisma'
   import { ActionResult } from '@/types/actions'
   
   // Input validation schema
   const createSchema = z.object({
     title: z.string().min(1).max(255),
     content: z.string().min(1),
     published: z.boolean().default(false),
   })
   
   export async function createPost(
     prevState: ActionResult,
     formData: FormData
   ): Promise<ActionResult> {
     try {
       // Validate input
       const validatedFields = createSchema.parse({
         title: formData.get('title'),
         content: formData.get('content'),
         published: formData.get('published') === 'true',
       })
       
       // Perform database operation
       const post = await prisma.post.create({
         data: validatedFields,
       })
       
       // Revalidate cache
       revalidatePath('/posts')
       revalidatePath(`/posts/${post.id}`)
       
       // Return success
       return {
         success: true,
         message: 'Post created successfully',
         data: post,
       }
     } catch (error) {
       if (error instanceof z.ZodError) {
         return {
           success: false,
           message: 'Validation failed',
           errors: error.flatten().fieldErrors,
         }
       }
       
       return {
         success: false,
         message: 'Failed to create post',
       }
     }
   }
   ```

2. **Create form component** using the action:
   ```typescript
   'use client'
   
   import { useActionState } from 'react'
   import { createPost } from '@/server/actions/posts/create'
   import { Button } from '@/components/ui/button'
   import { Input } from '@/components/ui/input'
   
   export function CreatePostForm() {
     const [state, formAction, isPending] = useActionState(
       createPost,
       { success: false, message: '' }
     )
     
     return (
       <form action={formAction}>
         <Input name="title" required />
         <textarea name="content" required />
         
         {state.message && (
           <p className={state.success ? 'text-green-600' : 'text-red-600'}>
             {state.message}
           </p>
         )}
         
         <Button type="submit" disabled={isPending}>
           {isPending ? 'Creating...' : 'Create Post'}
         </Button>
       </form>
     )
   }
   ```

3. **Add optimistic updates** for better UX:
   ```typescript
   'use client'
   
   import { useOptimistic } from 'react'
   
   export function PostList({ posts }: { posts: Post[] }) {
     const [optimisticPosts, addOptimisticPost] = useOptimistic(
       posts,
       (state, newPost: Post) => [...state, newPost]
     )
     
     async function action(formData: FormData) {
       // Add optimistic post
       addOptimisticPost({
         id: Math.random().toString(),
         title: formData.get('title') as string,
         // ... temporary data
       })
       
       // Call server action
       await createPost(formData)
     }
   }
   ```

4. **Common patterns**:
   - CRUD operations (create, update, delete)
   - Bulk operations
   - File uploads
   - Complex validations
   - Transaction handling

5. **Error handling**:
   - Validation errors with field-specific messages
   - Database constraint errors
   - Permission checks
   - Rate limiting

## Examples

- `/nextjs-server-action createUser user` - User creation
- `/nextjs-server-action updatePost post` - Post update
- `/nextjs-server-action deleteComment comment` - Comment deletion

## Security Considerations

1. Always validate input with Zod
2. Check user permissions
3. Use parameterized queries (Prisma does this)
4. Implement rate limiting for public actions
5. Log security-relevant actions

## Validation

1. Action executes without errors
2. Database changes are persisted
3. Cache is properly invalidated
4. Error states are handled
5. TypeScript types are correct