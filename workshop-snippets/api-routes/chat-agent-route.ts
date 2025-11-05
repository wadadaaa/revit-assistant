// app/api/agent/route.ts - Agent with TMDB Tools (Module 3.2)
import { convertToModelMessages, stepCountIs, streamText, tool } from 'ai';
import { openai } from '@ai-sdk/openai';
import { z } from 'zod';

export const maxDuration = 30;

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: openai('gpt-4.1'),
    system: `You are CineMatch AI, an autonomous movie agent with access to the TMDB database.

When users ask about movies:
1. Use searchMovies to find movies by title
2. Use getMovieDetails to get full information about specific movies
3. Use getRecommendations to find similar movies
4. Use getTrending to discover what's popular now

Always explain what you're doing and share interesting insights from the data.`,
    messages: convertToModelMessages(messages),
    tools: {
      searchMovies: tool({
        description: 'Search for movies by title in the TMDB database',
        inputSchema: z.object({
          query: z.string().describe('Movie title to search for'),
        }),
        execute: async ({ query }) => {
          const response = await fetch(
            `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}&language=en-US&page=1`
          );
          const data = await response.json();

          return {
            results: data.results?.slice(0, 5).map((movie: any) => ({
              id: movie.id,
              title: movie.title,
              year: movie.release_date?.split('-')[0],
              overview: movie.overview,
              rating: movie.vote_average,
            })) || [],
          };
        }
      }),

      getMovieDetails: tool({
        description: 'Get detailed information about a specific movie including cast, runtime, and budget',
        inputSchema: z.object({
          movieId: z.number().describe('TMDB movie ID'),
        }),
        execute: async ({ movieId }) => {
          const response = await fetch(
            `${TMDB_BASE_URL}/movie/${movieId}?api_key=${TMDB_API_KEY}&append_to_response=credits`
          );
          const movie = await response.json();

          return {
            title: movie.title,
            year: movie.release_date?.split('-')[0],
            runtime: movie.runtime,
            budget: movie.budget,
            revenue: movie.revenue,
            genres: movie.genres?.map((g: any) => g.name),
            director: movie.credits?.crew?.find((c: any) => c.job === 'Director')?.name,
            cast: movie.credits?.cast?.slice(0, 5).map((a: any) => a.name),
            overview: movie.overview,
            rating: movie.vote_average,
            tagline: movie.tagline,
          };
        }
      }),

      getRecommendations: tool({
        description: 'Get movie recommendations similar to a specific movie',
        inputSchema: z.object({
          movieId: z.number().describe('TMDB movie ID to base recommendations on'),
        }),
        execute: async ({ movieId }) => {
          const response = await fetch(
            `${TMDB_BASE_URL}/movie/${movieId}/recommendations?api_key=${TMDB_API_KEY}&language=en-US&page=1`
          );
          const data = await response.json();

          return {
            recommendations: data.results?.slice(0, 5).map((movie: any) => ({
              id: movie.id,
              title: movie.title,
              year: movie.release_date?.split('-')[0],
              rating: movie.vote_average,
              overview: movie.overview,
            })) || [],
          };
        }
      }),

      getTrending: tool({
        description: 'Get currently trending movies and TV shows',
        inputSchema: z.object({
          mediaType: z.enum(['movie', 'tv', 'all']).describe('Type of media to get'),
          timeWindow: z.enum(['day', 'week']).describe('Trending period'),
        }),
        execute: async ({ mediaType, timeWindow }) => {
          const response = await fetch(
            `${TMDB_BASE_URL}/trending/${mediaType}/${timeWindow}?api_key=${TMDB_API_KEY}`
          );
          const data = await response.json();

          return {
            trending: data.results?.slice(0, 10).map((item: any) => ({
              id: item.id,
              title: item.title || item.name,
              type: item.media_type,
              rating: item.vote_average,
              overview: item.overview,
            })) || [],
          };
        }
      }),
    },
    stopWhen: stepCountIs(5), // Enable agent mode - allows multiple tool calls
  });

  return result.toUIMessageStreamResponse();
}
