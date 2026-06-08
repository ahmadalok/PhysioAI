import { GoogleGenerativeAI } from '@google/generative-ai'

export const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

// gemini-1.5-flash is free tier (1,500 requests/day, 1M tokens/day)
export const geminiModel = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })
