import { useContext, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, Plus, Check } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import movieService from "../services/movieService";

export default function MovieRow({ title, movies }) {
  const rowRef = useRef(null);
  const navigate = useNavigate();
  const { user, updateUser } = useContext(AuthContext);

  const handleScroll = (direction) => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  if (!movies || movies.length === 0) return null;

  return (
    <div className="space-y-4 py-4 relative group">
      <h2 className="text-2xl font-semibold text-white px-4 lg:px-12">{title}</h2>
      
      <div className="relative">
        <button 
          onClick={() => handleScroll("left")}
          className="absolute left-0 top-0 bottom-0 w-12 bg-black/50 z-20 hidden md:group-hover:flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronLeft className="w-8 h-8 text-white" />
        </button>

        <div 
          ref={rowRef}
          className="flex overflow-x-scroll hide-scrollbar gap-4 px-4 lg:px-12 pb-4 pt-2"
        >
          {movies.map((movie) => {
            const isInWatchlist = user?.watchlist?.some(m => m === movie._id || m._id === movie._id);
            
            return (
            <motion.div
              key={movie._id}
              whileHover={{ scale: 1.05, zIndex: 10 }}
              onClick={() => navigate(`/watch/${movie._id}`)}
              className="relative min-w-[200px] md:min-w-[250px] aspect-[16/9] rounded-md overflow-hidden cursor-pointer flex-shrink-0 bg-slate-800"
            >
              <img
                src={movie.thumbnailUrl || movie.posterUrl || "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=600&auto=format&fit=crop"}
                alt={movie.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <h3 className="text-white font-semibold text-sm truncate">{movie.title}</h3>
                <div className="flex items-center gap-2 mt-2">
                  <div className="bg-white rounded-full p-1.5 hover:bg-slate-200 transition-colors">
                    <Play className="w-4 h-4 text-black fill-black" />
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
                    className={`border border-white/50 rounded-full p-1.5 hover:bg-white/20 transition-colors ${isInWatchlist ? 'bg-primary/50 border-primary' : ''}`}
                  >
                    {isInWatchlist ? (
                      <Check className="w-4 h-4 text-white" />
                    ) : (
                      <Plus className="w-4 h-4 text-white" />
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          )})}
        </div>

        <button 
          onClick={() => handleScroll("right")}
          className="absolute right-0 top-0 bottom-0 w-12 bg-black/50 z-20 hidden md:group-hover:flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronRight className="w-8 h-8 text-white" />
        </button>
      </div>
    </div>
  );
}
