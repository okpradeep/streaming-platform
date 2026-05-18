import { useEffect, useState } from "react";
import HeroBanner from "../components/HeroBanner";
import MovieRow from "../components/MovieRow";
import movieService from "../services/movieService";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await movieService.getMovies();
        if (response.success) {
          setMovies(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch movies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-premium-dark flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  const featuredMovie = movies.find(m => m.featured) || movies[0];
  const trendingMovies = movies;
  const sciFiMovies = movies.filter(m => m.genres?.includes('Sci-Fi'));
  const newReleases = [...movies].sort((a, b) => b.releaseYear - a.releaseYear).slice(0, 5);
  const actionMovies = movies.filter(m => m.genres?.includes('Action'));

  return (
    <div className="min-h-screen bg-premium-dark pb-20">
      <HeroBanner featuredMovie={featuredMovie} />
      
      <div className="relative z-20 -mt-24 md:-mt-32 space-y-8">
        {trendingMovies.length > 0 && <MovieRow title="Trending Now" movies={trendingMovies} />}
        {newReleases.length > 0 && <MovieRow title="New Releases" movies={newReleases} />}
        {sciFiMovies.length > 0 && <MovieRow title="Sci-Fi & Fantasy" movies={sciFiMovies} />}
        {actionMovies.length > 0 && <MovieRow title="Action Packed" movies={actionMovies} />}
      </div>
    </div>
  );
}
