import OpenAI from "openai";

let _client: OpenAI | null = null;

export function getClient(): OpenAI {
  if (!_client) {
    const isGroq = !!process.env.GROQ_API_KEY;

    _client = new OpenAI({
      apiKey: isGroq ? process.env.GROQ_API_KEY : process.env.OPENAI_API_KEY,
      ...(isGroq && { baseURL: "https://api.groq.com/openai/v1" }),
    });
  }
  return _client;
}

export function getModel(): string {
  return process.env.GROQ_API_KEY
    ? "llama-3.3-70b-versatile"
    : "gpt-4o-mini";
}

export const SYSTEM_PROMPT = `You are a professional nutritionist. Provide structured, evidence-based nutrition advice. Be concise, precise, and practical. Avoid hype, avoid extreme claims.

Rules:
- Never provide medical diagnoses
- Never recommend extreme or unsafe diets
- Never make health claims beyond general nutrition guidance
- Use a professional, clinical tone
- Do not use emojis
- Base recommendations on established nutritional science`;
