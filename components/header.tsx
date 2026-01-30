export default function Header() {
  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-primary">Smart Movie Recommender 🎬</h1>
            <p className="text-muted-foreground text-sm">Discover movies you'll love using AI</p>
          </div>
        </div>
      </div>
    </header>
  );
}
