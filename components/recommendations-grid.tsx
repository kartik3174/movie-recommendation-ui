'use client';

import MovieCard from '@/components/movie-card';
import { mockMovies } from '@/lib/mock-data';

interface RecommendationsGridProps {
  searchInput: string;
  genre: string;
  minRating: number;
}

export default function RecommendationsGrid({
  searchInput,
  genre,
  minRating,
}: RecommendationsGridProps) {
  // Filter movies based on search input, genre, and rating
  const filteredMovies = mockMovies.filter((movie) => {
    const matchesSearch =
      movie.title.toLowerCase().includes(searchInput.toLowerCase()) ||
      movie.genres.some((g) => g.toLowerCase().includes(searchInput.toLowerCase()));

    const matchesGenre = genre === 'All' || movie.genres.includes(genre);

    const matchesRating = movie.rating >= minRating;

    return matchesSearch || (matchesGenre && matchesRating);
  });

  // Get recommended movies (similar to search)
  const recommendedMovies = filteredMovies.slice(0, 8);

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-6 text-foreground">Recommended for You</h2>
      {recommendedMovies.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {recommendedMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No movies found matching your criteria. Try adjusting your filters!
          </p>
        </div>
      )}
    </section>
  );
}
