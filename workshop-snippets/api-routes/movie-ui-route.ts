// app/api/movie-ui/route.ts - Generative UI (Module 2.3)
import { anthropic } from '@ai-sdk/anthropic';
import { streamObject } from 'ai';
import { z } from 'zod';

export const maxDuration = 30;

// Discriminated union schema - AI picks which type to return!
const MovieUISchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('single-movie'),
    title: z.string(),
    year: z.number(),
    director: z.string(),
    genre: z.string(),
    rating: z.number().min(1).max(10),
    plot: z.string(),
    highlights: z.array(z.string()).describe('What makes this movie special'),
  }),
  z.object({
    type: z.literal('comparison'),
    title: z.string().describe('Comparison title'),
    movies: z.array(
      z.object({
        title: z.string(),
        year: z.number(),
        strengths: z.array(z.string()),
        weaknesses: z.array(z.string()),
        bestFor: z.string().describe('Best for what type of viewer'),
      })
    ).describe('2-3 movies to compare'),
  }),
  z.object({
    type: z.literal('stats'),
    stat: z.string().describe('The main statistic'),
    context: z.string().describe('What this stat means'),
    examples: z.array(z.string()).describe('2-3 example movies or facts'),
  }),
]);

export async function POST(req: Request) {
  const { prompt } = await req.json();

  const result = streamObject({
    model: anthropic('claude-3-5-sonnet-20241022'),
    schema: MovieUISchema,
    system: `You are a movie expert. Based on the user's question, choose the best UI format:
    - Use type "single-movie" for discussing one specific movie in detail
    - Use type "comparison" when comparing multiple movies
    - Use type "stats" for facts, numbers, or trivia about cinema

    The type field determines which component renders on the frontend.`,
    prompt,
  });

  return result.toTextStreamResponse();
}
