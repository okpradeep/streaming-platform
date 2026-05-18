import { useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import { Play, Plus, Check } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import movieService from "../services/movieService";

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedGenre, setSelectedGenre] = useState("");
  const { user, updateUser } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const params = { type: 'movie' };
        if (selectedGenre) params.genre = selectedGenre;
        
        const response = await movieService.getMovies(params);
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
  }, [selectedGenre]);

  if (loading) {
    return (
      <div className="min-h-screen bg-premium-dark flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-premium-dark pt-24 pb-20 px-4 md:px-8 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="mb-8 flex justify-between items-end">
          <h1 className="text-3xl md:text-4xl font-bold font-display text-white">
            Movies
          </h1>
          <div className="flex gap-2">
            <select 
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="bg-black/50 border border-white/20 text-white text-sm rounded-md py-1.5 px-3 focus:outline-none focus:border-primary"
            >
              <option value="">All Genres</option>
              <option value="Action">Action</option>
              <option value="Adventure">Adventure</option>
              <option value="Sci-Fi">Sci-Fi</option>
              <option value="Drama">Drama</option>
              <option value="Comedy">Comedy</option>
              <option value="Thriller">Thriller</option>
              <option value="Crime">Crime</option>
              <option value="Romance">Romance</option>
              <option value="Music">Music</option>
              <option value="Biography">Biography</option>
            </select>
          </div>
        </div>

        {movies.length === 0 ? (
          <div className="text-center py-20">
            <h3 className="text-2xl text-slate-400 mb-4">No movies found</h3>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {movies.map((movie) => {
              const isInWatchlist = user?.watchlist?.some(m => m === movie._id || m._id === movie._id);
              
              return (
              <motion.div
                key={movie._id}
                whileHover={{ scale: 1.05 }}
                onClick={() => navigate(`/watch/${movie._id}`)}
                className="relative aspect-[2/3] rounded-xl overflow-hidden cursor-pointer group bg-slate-800"
              >
                <img
                  src={movie.thumbnailUrl || movie.posterUrl}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <h3 className="text-white font-semibold mb-3 truncate">{movie.title}</h3>
                  <div className="flex items-center gap-3">
                  <div className="bg-primary flex-1 py-1.5 rounded-md flex items-center justify-center hover:bg-red-700 transition-colors">
                      <Play className="w-5 h-5 text-white fill-white" />
                  </div>
                  <button 
                    onClick={async (e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (!user) return;
                      try {
                        if (isInWatchlist) {
                          const res = await movieService.removeFromWatchlist(movie._id);
                          if (res.success) updateUser({ watchlist: res.data });
                        } else {
                          const res = await movieService.addToWatchlist(movie._id);
                          if (res.success) updateUser({ watchlist: res.data });
                        }
                      } catch (err) {
                        console.error("Failed to update watchlist", err);
                      }
                    }}
                    className={`border border-white/50 p-1.5 rounded-md hover:bg-white/20 transition-colors ${isInWatchlist ? 'bg-primary/50 border-primary' : ''}`}
                  >
                      {isInWatchlist ? (
                        <Check className="w-5 h-5 text-white" />
                      ) : (
                        <Plus className="w-5 h-5 text-white" />
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            )})}
          </div>
        )}
      </motion.div>
    </div>
  );
}
