// app/watchlist/page.tsx - Structured Watchlists (Module 2.2)
'use client';

import { experimental_useObject as useObject } from '@ai-sdk/react';
import { z } from 'zod';

const WatchlistSchema = z.object({
  title: z.string(),
  theme: z.string(),
  movies: z.array(z.object({
    title: z.string(),
    year: z.number(),
    genre: z.string(),
    director: z.string(),
    why: z.string(),
    rating: z.number(),
  })),
  watchTips: z.string(),
});

export default function WatchlistPage() {
  const { object, submit, isLoading } = useObject({
    api: '/api/watchlist',
    schema: WatchlistSchema,
  });

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">🎬 Watchlist Generator</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          submit({ prompt: formData.get('prompt') as string });
        }}
        className="mb-8"
      >
        <input
          name="prompt"
          placeholder="E.g., 'Mind-bending sci-fi movies' or 'Feel-good 90s comedies'"
          className="w-full p-3 border rounded-lg mb-2 text-gray-900"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
        >
          Generate Watchlist
        </button>
      </form>

      {object && (
        <div className="bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-2xl font-bold text-purple-600 mb-2">{object.title}</h2>
          <p className="text-gray-600 mb-6 italic">{object.theme}</p>

          <div className="space-y-4 mb-6">
            {object.movies?.map((movie, idx) => (
              <div key={idx} className="border-l-4 border-purple-500 pl-4 py-2">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-bold text-lg">{movie.title}</h3>
                  <span className="text-sm text-gray-500">({movie.year})</span>
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  <span className="font-semibold">{movie.genre}</span> • Dir: {movie.director} • ⭐ {movie.rating}/10
                </div>
                <p className="text-sm text-gray-700">{movie.why}</p>
              </div>
            ))}
          </div>

          {object.watchTips && (
            <div className="bg-purple-50 p-4 rounded">
              <h3 className="font-semibold mb-2">💡 Watch Tips</h3>
              <p className="text-sm text-gray-700">{object.watchTips}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
