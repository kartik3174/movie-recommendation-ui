'use client';

import { useState } from 'react';
import Header from '@/components/header';
import SearchSection from '@/components/search-section';
import RecommendationsGrid from '@/components/recommendations-grid';
import TopRatedSection from '@/components/top-rated-section';
import Sidebar from '@/components/sidebar';
import Footer from '@/components/footer';

export default function Home() {
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [minRating, setMinRating] = useState(5);
  const [searchInput, setSearchInput] = useState('');
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [showRecommendations, setShowRecommendations] = useState(false);

  const handleRecommend = () => {
    if (searchInput.trim()) {
      setShowRecommendations(true);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <Sidebar
              selectedGenre={selectedGenre}
              onGenreChange={setSelectedGenre}
              minRating={minRating}
              onRatingChange={setMinRating}
            />
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <SearchSection
              value={searchInput}
              onChange={setSearchInput}
              onRecommend={handleRecommend}
            />

            {showRecommendations && (
              <RecommendationsGrid searchInput={searchInput} genre={selectedGenre} minRating={minRating} />
            )}

            <TopRatedSection />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
