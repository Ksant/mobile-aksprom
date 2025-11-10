import { inngest } from '../client'

export const processDocument = inngest.createFunction(
  { id: 'process-document' },
  { event: 'document.uploaded' },
  async ({ event, step }) => {
    // TODO: Implement document processing logic
    console.log('Processing document:', event.data)

    return {
      success: true,
      documentId: event.data.documentId
    }
  }
)

export const functions = [
  processDocument
]
