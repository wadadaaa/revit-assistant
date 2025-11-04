// components/MovieUIComponents.tsx

// Single Movie Card
export function SingleMovieCard({ title, year, director, genre, rating, plot, highlights }: any) {
  return (
    <div className="bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-200 rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-3xl font-bold text-purple-900">{title}</h2>
          <p className="text-gray-600">({year}) • Dir: {director}</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-yellow-500">⭐ {rating}/10</div>
          <p className="text-sm text-gray-600">{genre}</p>
        </div>
      </div>

      <p className="text-gray-700 mb-4 leading-relaxed">{plot}</p>

      {highlights && highlights.length > 0 && (
        <div className="bg-white rounded-lg p-4">
          <h3 className="font-semibold text-purple-700 mb-2">✨ What Makes It Special</h3>
          <ul className="space-y-2">
            {highlights.map((highlight: string, i: number) => (
              <li key={i} className="text-sm text-gray-700 flex items-start">
                <span className="text-purple-500 mr-2">•</span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// Movie Comparison Component
export function MovieComparison({ title, movies }: any) {
  return (
    <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
      <h2 className="text-2xl font-bold text-blue-900 mb-6">{title}</h2>
      <div className="grid gap-6">
        {movies?.map((movie: any, i: number) => (
          <div key={i} className="bg-white rounded-lg p-5 border border-blue-200">
            <h3 className="font-bold text-xl mb-4 text-blue-800">
              {movie.title} ({movie.year})
            </h3>

            <div className="grid md:grid-cols-2 gap-4 mb-3">
              <div>
                <p className="text-sm font-semibold text-green-700 mb-2">✓ Strengths:</p>
                <ul className="text-sm space-y-1">
                  {movie.strengths?.map((strength: string, j: number) => (
                    <li key={j} className="text-gray-700">• {strength}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold text-red-700 mb-2">✗ Weaknesses:</p>
                <ul className="text-sm space-y-1">
                  {movie.weaknesses?.map((weakness: string, j: number) => (
                    <li key={j} className="text-gray-700">• {weakness}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-blue-50 p-3 rounded text-sm">
              <span className="font-semibold text-blue-700">Best for:</span>
              <span className="text-gray-700 ml-2">{movie.bestFor}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Movie Stats Component
export function MovieStats({ stat, context, examples }: any) {
  return (
    <div className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-300 rounded-lg p-6 text-center">
      <div className="text-6xl font-bold text-orange-600 mb-4">{stat}</div>
      <p className="text-lg text-gray-700 mb-6">{context}</p>

      {examples && examples.length > 0 && (
        <div className="bg-white rounded-lg p-4">
          <h3 className="font-semibold text-orange-700 mb-3">Examples:</h3>
          <ul className="text-sm text-gray-700 space-y-2">
            {examples.map((example: string, i: number) => (
              <li key={i}>🎬 {example}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
