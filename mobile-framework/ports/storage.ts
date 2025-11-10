/**
 * Storage Port
 * Defines interface for file storage operations
 */

export interface StorageAdapter {
  /**
   * Upload a file
   */
  upload(_params: {
    path: string
    data: string | Blob | ArrayBuffer
    contentType?: string
  }): Promise<{ url: string; path: string }>

  /**
   * Download a file
   */
  download(_params: { path: string }): Promise<{ data: ArrayBuffer; contentType: string }>

  /**
   * Delete a file
   */
  delete(_params: { path: string }): Promise<void>

  /**
   * List files in a directory
   */
  list(_params: { prefix: string; limit?: number }): Promise<Array<{ path: string; size: number }>>

  /**
   * Get file metadata
   */
  getMetadata(_params: { path: string }): Promise<{ size: number; contentType: string }>
}
