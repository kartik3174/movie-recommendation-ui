import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const movieTitle = request.nextUrl.searchParams.get('movieTitle');

    if (!movieTitle) {
      return NextResponse.json({ error: 'Movie title is required' }, { status: 400 });
    }

    // Try to get YouTube API key if available
    const apiKey = process.env.YOUTUBE_API_KEY;

    if (apiKey) {
      try {
        // Search for trailer on YouTube using API
        const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(
          `${movieTitle} official trailer`
        )}&type=video&maxResults=1&key=${apiKey}`;

        const searchResponse = await fetch(searchUrl, {
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (searchResponse.ok) {
          const searchData = await searchResponse.json();

          if (searchData.items && searchData.items.length > 0) {
            const videoId = searchData.items[0].id.videoId;
            const trailerUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
            return NextResponse.json({ trailerUrl });
          }
        }
      } catch (apiError) {
        console.error('[v0] YouTube API error:', apiError);
        // Fall through to no-API method
      }
    }

    // Fallback: Generate YouTube search redirect URL for the client to open
    // This uses YouTube's search functionality without requiring an API key
    const searchQuery = encodeURIComponent(`${movieTitle} trailer`);
    const trailerUrl = `https://www.youtube.com/results?search_query=${searchQuery}`;

    return NextResponse.json({
      trailerUrl,
      searchBased: true,
      movieTitle,
    });
  } catch (error) {
    console.error('[v0] Error processing trailer request:', error);
    return NextResponse.json(
      { error: 'Failed to process trailer request' },
      { status: 500 }
    );
  }
}
