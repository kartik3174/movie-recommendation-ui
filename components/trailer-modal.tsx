'use client';

import { useState, useEffect } from 'react';
import { X, Play, ExternalLink } from 'lucide-react';

interface TrailerModalProps {
  isOpen: boolean;
  movieTitle: string;
  onClose: () => void;
}

interface TrailerData {
  trailerUrl: string;
  searchBased?: boolean;
  movieTitle?: string;
}

export default function TrailerModal({ isOpen, movieTitle, onClose }: TrailerModalProps) {
  const [trailerData, setTrailerData] = useState<TrailerData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (isOpen && movieTitle) {
      fetchTrailer();
    }
  }, [isOpen, movieTitle]);

  const fetchTrailer = async () => {
    setLoading(true);
    setError('');
    setTrailerData(null);

    try {
      const response = await fetch(`/api/get-trailer?movieTitle=${encodeURIComponent(movieTitle)}`);

      if (!response.ok) {
        throw new Error('Failed to fetch trailer');
      }

      const data = await response.json();

      if (data.trailerUrl) {
        setTrailerData(data);
      } else {
        setError('Trailer not found for this movie');
      }
    } catch (err) {
      console.log('[v0] Trailer fetch error:', err);
      setError('Unable to load trailer. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const trailerUrl = trailerData?.trailerUrl;

  return (
    <div
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-card rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-bold text-foreground truncate">{movieTitle} - Trailer</h2>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Close trailer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex items-center justify-center bg-black relative overflow-hidden">
          {loading && (
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 border-3 border-primary border-t-transparent rounded-full animate-spin" />
              <p className="text-foreground text-sm">Loading trailer...</p>
            </div>
          )}

          {error && !loading && (
            <div className="text-center px-6">
              <p className="text-muted-foreground mb-4">{error}</p>
              <button
                onClick={fetchTrailer}
                className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
              >
                Try Again
              </button>
            </div>
          )}

          {trailerData && !loading && (
            <>
              {trailerData.searchBased ? (
                <div className="text-center px-6 py-8">
                  <p className="text-foreground mb-6">
                    Open YouTube to watch the trailer for{' '}
                    <span className="font-semibold text-accent">{movieTitle}</span>
                  </p>
                  <a
                    href={trailerData.trailerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold"
                  >
                    <Play className="w-5 h-5" />
                    Watch on YouTube
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              ) : (
                <iframe
                  width="100%"
                  height="100%"
                  src={trailerData.trailerUrl}
                  title={`${movieTitle} Trailer`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
