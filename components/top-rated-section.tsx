'use client';

import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from '@/components/movie-card';
import { mockMovies } from '@/lib/mock-data';

export default function TopRatedSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const topRatedMovies = [...mockMovies].sort((a, b) => b.rating - a.rating).slice(0, 12);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      const newScrollLeft =
        scrollContainerRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-6 text-foreground">Top Rated Movies</h2>

      <div className="relative group">
        {/* Scroll Container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto pb-2 scroll-smooth"
          style={{ scrollBehavior: 'smooth' }}
        >
          {topRatedMovies.map((movie) => (
            <div key={movie.id} className="flex-shrink-0 w-56">
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>

        {/* Left Scroll Button */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/3 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 bg-primary/80 hover:bg-primary text-primary-foreground p-2 rounded-full"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Right Scroll Button */}
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/3 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 bg-primary/80 hover:bg-primary text-primary-foreground p-2 rounded-full"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
}
