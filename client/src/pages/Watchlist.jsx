import { useContext } from "react";
import { motion } from "framer-motion";
import { Play, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import movieService from "../services/movieService";

export default function Watchlist() {
  const { user, updateUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const removeFromList = async (id) => {
    try {
      const response = await movieService.removeFromWatchlist(id);
      if (response.success) {
        updateUser({ watchlist: response.data });
      }
    } catch (error) {
      console.error("Failed to remove from watchlist:", error);
    }
  };

  const watchlist = user?.watchlist || [];

  return (
    <div className="min-h-screen bg-premium-dark pt-24 pb-20 px-4 md:px-8 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl md:text-4xl font-bold font-display text-white mb-8">
          My Watchlist
        </h1>

        {watchlist.length === 0 ? (
          <div className="text-center py-20">
            <h3 className="text-2xl text-slate-400 mb-4">Your watchlist is empty</h3>
            <Link to="/" className="btn btn-outline inline-block">
              Explore Content
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {watchlist.map((movie) => (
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
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      removeFromList(movie._id);
                    }}
                    className="border border-white/50 p-1.5 rounded-md hover:bg-white/20 transition-colors"
                  >
                      <X className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
