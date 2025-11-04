// components/MovieCard.tsx
interface MovieCardProps {
  title: string;
  year?: number;
  rating?: number;
  overview?: string;
  posterPath?: string;
}

export function MovieCard({ title, year, rating, overview, posterPath }: MovieCardProps) {
  const posterUrl = posterPath
    ? `https://image.tmdb.org/t/p/w500${posterPath}`
    : '/placeholder-movie.png';

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden max-w-sm">
      <img
        src={posterUrl}
        alt={title}
        className="w-full h-64 object-cover"
      />
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-bold text-gray-800">{title}</h3>
          {year && <span className="text-gray-600">({year})</span>}
        </div>
        {rating && (
          <div className="flex items-center mb-2">
            <span className="text-yellow-500 font-semibold">⭐ {rating.toFixed(1)}/10</span>
          </div>
        )}
        {overview && (
          <p className="text-gray-700 text-sm line-clamp-3">{overview}</p>
        )}
      </div>
    </div>
  );
}
