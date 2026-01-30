'use client';

import React from "react"

import { useState } from 'react';
import { Star, Play } from 'lucide-react';
import TrailerModal from '@/components/trailer-modal';

interface Movie {
  id: number;
  title: string;
  poster: string;
  genres: string[];
  rating: number;
  similarity: number;
}

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  const handlePlayTrailer = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsTrailerOpen(true);
  };

  return (
    <div className="relative group cursor-pointer">
      {/* Poster Image */}
      <div
        className="relative bg-card rounded-lg overflow-hidden aspect-video mb-3 transition-transform duration-300"
        style={{
          transform: isHovered ? 'scale(1.05)' : 'scale(1)',
          boxShadow: isHovered ? '0 20px 40px rgba(0,0,0,0.8)' : '0 4px 12px rgba(0,0,0,0.5)',
        }}
        onClick={handlePlayTrailer}
      >
        <div className="w-full h-full bg-gradient-to-br from-accent/30 to-primary/30 flex items-center justify-center text-muted-foreground">
          <span className="text-4xl">🎬</span>
        </div>

        {/* Overlay on hover */}
        {isHovered && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-200">
            <div className="text-center flex flex-col items-center gap-2">
              <Play className="w-12 h-12 text-primary fill-primary" />
              <p className="text-white font-semibold">Play Trailer</p>
            </div>
          </div>
        )}

      </div>

      {/* Similarity Badge */}
      <div className="absolute top-2 right-2 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-bold">
        {movie.similarity}%
      </div>

      {/* Movie Info */}
      <div className="space-y-2">
        <h3 className="font-bold text-sm text-foreground line-clamp-2">{movie.title}</h3>

        {/* Genre Tags */}
        <div className="flex flex-wrap gap-1">
          {movie.genres.slice(0, 2).map((genre) => (
            <span key={genre} className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
              {genre}
            </span>
          ))}
          {movie.genres.length > 2 && (
            <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">+{movie.genres.length - 2}</span>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(movie.rating / 2)
                    ? 'fill-accent text-accent'
                    : 'text-muted-foreground'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground ml-1">{movie.rating.toFixed(1)}</span>
        </div>
      </div>

      {/* Trailer Modal */}
      <TrailerModal
        isOpen={isTrailerOpen}
        movieTitle={movie.title}
        onClose={() => setIsTrailerOpen(false)}
      />
    </div>
  );
}
