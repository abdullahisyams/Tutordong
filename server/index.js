import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import Replicate from 'replicate'

const app = express()
app.use(cors())
app.use(express.json({ limit: '2mb' }))

const replicate = new Replicate({ auth: process.env.REPLICATE_API_TOKEN })

// Health
app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

// Summarize text using a general instruction-following model
app.post('/api/summarize', async (req, res) => {
  try {
    const { text, style = 'short' } = req.body || {}
    if (!text) return res.status(400).json({ error: 'text is required' })
    const prompt = `Summarize the following content in a ${style} style. Keep it clear and useful.\n\nCONTENT:\n${text}`

    const output = await replicate.run(
      'ibm-granite/granite-3.3-8b-instruct',
      { input: { prompt, max_tokens: 512, temperature: 0.3 } }
    )

    const result = Array.isArray(output) ? output.join('') : String(output)
    res.json({ summary: result })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'summarize_failed' })
  }
})

// Chat about a question with optional context
app.post('/api/chat', async (req, res) => {
  try {
    const { question, context = '' } = req.body || {}
    if (!question) return res.status(400).json({ error: 'question is required' })
    const system = context
      ? `You are a helpful tutor. Use the provided CONTEXT when relevant.\n\nCONTEXT:\n${context}`
      : 'You are a helpful tutor.'
    const prompt = `${system}\n\nQUESTION: ${question}`

    const output = await replicate.run(
      'ibm-granite/granite-3.3-8b-instruct',
      { input: { prompt, max_tokens: 512, temperature: 0.4 } }
    )

    const result = Array.isArray(output) ? output.join('') : String(output)
    res.json({ answer: result })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'chat_failed' })
  }
})

// Explain code quickly
app.post('/api/code/explain', async (req, res) => {
  try {
    const { code } = req.body || {}
    if (!code) return res.status(400).json({ error: 'code is required' })
    const prompt = `Explain clearly and concisely what the following code does and any potential issues or improvements.\n\nCODE:\n${code}`

    const output = await replicate.run(
      'ibm-granite/granite-3.3-8b-instruct',
      { input: { prompt, max_tokens: 512, temperature: 0.2 } }
    )

    const result = Array.isArray(output) ? output.join('') : String(output)
    res.json({ explanation: result })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'explain_failed' })
  }
})

const PORT = process.env.PORT || 8787
app.listen(PORT, () => {
  console.log(`server listening on http://localhost:${PORT}`)
})


