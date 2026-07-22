import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT ?? 3001

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'AADO API',
    message: 'Backend skeleton ready — connect Prisma when PostgreSQL is configured',
  })
})

// Placeholder routes for future implementation
app.get('/api/projects', (_req, res) => {
  res.json({ message: 'Not implemented — frontend uses static data for now' })
})

app.get('/api/news', (_req, res) => {
  res.json({ message: 'Not implemented — frontend uses static data for now' })
})

app.post('/api/contact', (_req, res) => {
  res.status(501).json({ message: 'Not implemented — connect to Prisma ContactSubmission model' })
})

app.post('/api/newsletter', (_req, res) => {
  res.status(501).json({ message: 'Not implemented — connect to Prisma NewsletterSubscriber model' })
})

app.listen(PORT, () => {
  console.log(`AADO API server running on http://localhost:${PORT}`)
})
