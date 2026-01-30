'use client';

import { genres } from '@/lib/mock-data';

interface SidebarProps {
  selectedGenre: string;
  onGenreChange: (genre: string) => void;
  minRating: number;
  onRatingChange: (rating: number) => void;
}

export default function Sidebar({
  selectedGenre,
  onGenreChange,
  minRating,
  onRatingChange,
}: SidebarProps) {
  return (
    <aside className="bg-card rounded-lg p-6 border border-border sticky top-24 h-fit">
      <h3 className="text-lg font-bold text-foreground mb-4">Filters</h3>

      {/* Genre Filter */}
      <div className="mb-8">
        <label className="block text-sm font-semibold text-foreground mb-3">Genre</label>
        <select
          value={selectedGenre}
          onChange={(e) => onGenreChange(e.target.value)}
          className="w-full bg-secondary text-foreground border border-border rounded px-3 py-2 text-sm"
        >
          <option value="All">All Genres</option>
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      {/* Rating Filter */}
      <div>
        <label className="block text-sm font-semibold text-foreground mb-3">
          Minimum Rating: <span className="text-accent">{minRating.toFixed(1)}</span>
        </label>
        <input
          type="range"
          min="0"
          max="10"
          step="0.5"
          value={minRating}
          onChange={(e) => onRatingChange(parseFloat(e.target.value))}
          className="w-full accent-primary"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-2">
          <span>0</span>
          <span>10</span>
        </div>
      </div>

      {/* Reset Button */}
      <button
        onClick={() => {
          onGenreChange('All');
          onRatingChange(5);
        }}
        className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground py-2 rounded text-sm font-medium transition-colors"
      >
        Reset Filters
      </button>
    </aside>
  );
}
