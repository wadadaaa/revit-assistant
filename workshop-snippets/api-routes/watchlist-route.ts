// app/api/watchlist/route.ts - Structured Watchlists (Module 2.2)
import { anthropic } from '@ai-sdk/anthropic';
import { streamObject } from 'ai';
import { z } from 'zod';

export const maxDuration = 30;

const WatchlistSchema = z.object({
  title: z.string().describe('Creative watchlist title'),
  theme: z.string().describe('The theme or mood of this watchlist'),
  movies: z.array(
    z.object({
      title: z.string().describe('Movie title'),
      year: z.number().describe('Release year'),
      genre: z.string().describe('Primary genre'),
      director: z.string().describe('Director name'),
      why: z.string().describe('Why this movie fits the watchlist (1-2 sentences)'),
      rating: z.number().min(1).max(10).describe('Your rating out of 10'),
    })
  ).describe('5-7 curated movie recommendations'),
  watchTips: z.string().describe('Tips for enjoying this watchlist (watch order, themes to notice)'),
});

export async function POST(req: Request) {
  const { prompt } = await req.json();

  const result = streamObject({
    model: anthropic('claude-3-5-sonnet-20241022'),
    schema: WatchlistSchema,
    system: 'You are a movie curator creating themed watchlists. Be creative and thoughtful.',
    prompt: `Create a movie watchlist based on: "${prompt}"`,
  });

  return result.toTextStreamResponse();
}
