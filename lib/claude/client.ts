import { GoogleGenerativeAI } from '@google/generative-ai'

export const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

// gemini-1.5-flash was retired (404) and gemini-2.0-flash has no free-tier quota
// on this key (429 "limit: 0"). These two are free-tier available; each model has
// its own quota bucket, so on a rate-limit we jump to the next rather than waiting.
const MODEL_CHAIN = ['gemini-2.5-flash', 'gemini-2.5-flash-lite']

export const geminiModel = genAI.getGenerativeModel({ model: MODEL_CHAIN[0] })

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms))

// Generate text with resilience across the model chain.
// - 503 (transient overload): one short retry on the same model, then next model.
// - 429 (quota/rate limit): no point retrying the same model in-window, so jump
//   straight to the next model (separate quota bucket).
// - other errors: try the next model.
export async function generateText(prompt: string): Promise<string> {
  let lastErr: unknown
  for (const model of MODEL_CHAIN) {
    const m = genAI.getGenerativeModel({ model })
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const result = await m.generateContent(prompt)
        return result.response.text()
      } catch (err) {
        lastErr = err
        const status = (err as { status?: number })?.status
        if (status === 503 && attempt === 0) {
          await sleep(700)
          continue // brief retry for transient overload, then next model
        }
        break // 429 or other → move to next model immediately
      }
    }
  }
  throw lastErr
}
