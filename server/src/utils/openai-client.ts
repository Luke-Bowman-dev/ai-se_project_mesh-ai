import OpenAI from 'openai';

export const LLM_MODEL = 'gemini-3.5-flash-lite';

let client: OpenAI;

export const getClient = (): OpenAI => {
  if (!client) {
    client = new OpenAI({
      baseURL: 'https://generativelanguage.googleapis.com/v1beta/openai/',
      apiKey: process.env.GEMINI_API_KEY!,
    });
  }
  return client;
};

export const buildContext = (chunks: { text: string }[]): string => {
  if (chunks.length === 0) return 'No relevant context found.';
  return chunks.map((chunk, i) => `Chunk ${i + 1}: ${chunk.text}`).join('\n\n');
};

export const stripThinking = (text: string): string =>
  text.replace(/<think>[\s\S]*?<\/think>\s*/g, '').trim();