// app/movie-ui/page.tsx - Generative UI (Module 2.3)
'use client';

import { experimental_useObject as useObject } from '@ai-sdk/react';
import { SingleMovieCard, MovieComparison, MovieStats } from '@/components/MovieUIComponents';
import { z } from 'zod';

// Wrap discriminated union in an object for OpenAI compatibility
const MovieUISchema = z.object({
  response: z.discriminatedUnion('type', [
  z.object({
    type: z.literal('single-movie'),
    title: z.string(),
    year: z.number(),
    director: z.string(),
    genre: z.string(),
    rating: z.number(),
    plot: z.string(),
    highlights: z.array(z.string()),
  }),
  z.object({
    type: z.literal('comparison'),
    title: z.string(),
    movies: z.array(z.object({
      title: z.string(),
      year: z.number(),
      strengths: z.array(z.string()),
      weaknesses: z.array(z.string()),
      bestFor: z.string(),
    })),
  }),
  z.object({
    type: z.literal('stats'),
    stat: z.string(),
    context: z.string(),
    examples: z.array(z.string()),
  }),
]),
});

export default function MovieUIPage() {
  const { object, submit, isLoading } = useObject({
    api: '/api/movie-ui',
    schema: MovieUISchema,
  });

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-2">🎨 Generative Movie UI</h1>
      <p className="text-gray-600 mb-6">AI chooses the perfect UI for your movie question!</p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          submit({ prompt: formData.get('prompt') as string });
        }}
        className="mb-6"
      >
        <input
          name="prompt"
          placeholder="Ask about movies..."
          className="w-full p-3 border rounded-lg mb-2 text-gray-900"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 disabled:bg-gray-300"
        >
          {isLoading ? 'Generating UI...' : 'Generate'}
        </button>
      </form>

      {/* AI decides which component to render based on the "type" field! */}
      {object?.response && (
        <div className="animate-fade-in">
          {object.response.type === 'single-movie' && (
            <SingleMovieCard {...object.response} />
          )}
          {object.response.type === 'comparison' && (
            <MovieComparison {...object.response} />
          )}
          {object.response.type === 'stats' && (
            <MovieStats {...object.response} />
          )}
        </div>
      )}

      <div className="mt-6 p-4 bg-gray-50 rounded-lg text-sm text-gray-600">
        <p className="font-semibold mb-2">Try these prompts:</p>
        <ul className="space-y-1">
          <li>• "Tell me about Inception" → Single Movie Card</li>
          <li>• "Compare The Matrix and Blade Runner" → Comparison</li>
          <li>• "How long was the longest movie ever made?" → Stats Card</li>
        </ul>
      </div>
    </div>
  );
}
