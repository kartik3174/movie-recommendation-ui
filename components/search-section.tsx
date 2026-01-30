'use client';

import React from "react"

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

interface SearchSectionProps {
  value: string;
  onChange: (value: string) => void;
  onRecommend: () => void;
}

export default function SearchSection({ value, onChange, onRecommend }: SearchSectionProps) {
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onRecommend();
    }
  };

  return (
    <section className="mb-12">
      <div className="flex flex-col md:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Enter a movie you like..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyPress={handleKeyPress}
            className="pl-10 bg-card text-foreground border-border"
          />
        </div>
        <Button
          onClick={onRecommend}
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
        >
          Recommend
        </Button>
      </div>
    </section>
  );
}
