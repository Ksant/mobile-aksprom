export type PutObjectParams = {
  key: string
  content: Buffer | Uint8Array | string
  contentType?: string
}

export type StoredObject = {
  key: string
  size?: number
  contentType?: string
}

export interface StorageAdapter {
  put(params: PutObjectParams): Promise<StoredObject>
  get(key: string): Promise<Buffer | null>
  delete(key: string): Promise<void>
  getSignedUrl?(key: string, expiresInSeconds?: number): Promise<string | null>
}

