'use client'

export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  return (
    <html>
      <body style={{ padding: 24, fontFamily: 'system-ui, Arial, sans-serif' }}>
        <h1>Something went wrong</h1>
        <p>{error.message}</p>
      </body>
    </html>
  )
}

