import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Vercel runs api/grade.ts in production. This runs the same file under `npm run dev`.
function localApi(): Plugin {
  return {
    name: 'local-api',
    configureServer(server) {
      server.middlewares.use('/api/grade', async (req, res) => {
        const chunks: Buffer[] = []
        for await (const chunk of req) chunks.push(chunk)
        const { POST } = await server.ssrLoadModule('/api/grade.ts')
        const response: Response = await POST(
          new Request('http://localhost/api/grade', {
            method: 'POST',
            body: Buffer.concat(chunks).toString(),
          }),
        )
        res.statusCode = response.status
        res.setHeader('Content-Type', 'application/json')
        res.end(await response.text())
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), localApi()],
})
