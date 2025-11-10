# inngest-function-create [function-name]

Create a new Inngest background function with a basic structure, ready to be integrated into a workflow.

## Process

1.  **Create function file** in `inngest/functions/`:

    ```typescript
    // inngest/functions/[function-name].ts
    import { inngest } from '@/inngest/client'
    import { prisma } from '@/lib/prisma'
    
    export const [functionName] = inngest.createFunction(
      { id: '[function-name]' },
      { event: '[event-name]' }, // Define the event that triggers this function
      async ({ event, step }) => {
        // Log the event data
        console.log(`Received event: ${event.name}`, event.data)

        // Example: Update lesson status to PROCESSING
        // await prisma.lesson.update({
        //   where: { id: event.data.lessonId },
        //   data: { status: 'PROCESSING' },
        // })

        // Perform the core logic of this background function
        // Example: Generate text content for a lesson
        // const generatedContent = await step.run('generate-text', async () => {
        //   // Call an external API or perform heavy computation
        //   return 'Generated text content based on lesson data.'
        // })

        // Example: Send a new event to trigger the next step in the pipeline
        // await step.sendEvent('lesson.content.generated', { lessonId: event.data.lessonId, content: generatedContent })

        // Return a result
        return { event, body: 'Function executed successfully' }
      }
    )
    ```

2.  **Update `inngest/functions/index.ts`** to export the new function (if it exists, otherwise create it):

    ```typescript
    // inngest/functions/index.ts
    export * from './[function-name]'
    // export * from './anotherFunction'
    ```

3.  **Update `inngest/client.ts`** to import and register the new function (if it exists, otherwise create it):

    ```typescript
    // inngest/client.ts
    import { Inngest } from 'inngest'
    import * as functions from './functions'
    
    export const inngest = new Inngest({
      name: 'Language Learning Studio',
      schemas: new Inngest({ id: 'lls' }).addEvents({
        // Define your events here
        'lesson.generate.requested': {
          data: {
            lessonId: { type: 'string' },
            title: { type: 'string' },
            languageId: { type: 'string' },
          },
        },
        'lesson.content.generated': {
          data: {
            lessonId: { type: 'string' },
            content: { type: 'string' },
          },
        },
        // Add other events as needed
      }),
    })
    
    export const inngestFunctions = Object.values(functions)
    ```

## Examples

-   `/inngest-function-create generateLessonText`
-   `/inngest-function-create generateAudioForPhrase`
-   `/inngest-function-create compileVideo`

## Validation

1.  Run `npm run type-check` to verify types.
2.  Run `npm run lint` to check code style.
3.  Start Inngest Dev Server: `npm run inngest:dev`.
4.  Trigger the event that should activate the function (e.g., via a Server Action).
5.  Check Inngest Dev Server logs for function execution.

## Best Practices

-   **Idempotency**: Design functions to be idempotent (can be run multiple times without side effects).
-   **Error Handling**: Implement robust `try...catch` blocks and use `step.error()`.
-   **Step Functions**: Break down complex tasks into smaller `step.run()` calls.
-   **Event-Driven**: Define clear events for triggering functions and passing data.
-   **Logging**: Use `console.log` for debugging within Inngest functions.

---
