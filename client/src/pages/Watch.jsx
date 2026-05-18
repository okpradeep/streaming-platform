import { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Play, Plus, Check, ThumbsUp, Share2 } from "lucide-react";
import { motion } from "framer-motion";
import movieService from "../services/movieService";
import { AuthContext } from "../context/AuthContext";

export default function Watch() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user, updateUser } = useContext(AuthContext);
  const [isAdding, setIsAdding] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await movieService.getMovie(id);
        if (response.success) {
          setMovie(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch movie:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id]);

  const isInWatchlist = user?.watchlist?.some(m => m === id || m._id === id);

  const toggleWatchlist = async () => {
    if (!user) return;
    setIsAdding(true);
    try {
      if (isInWatchlist) {
        const response = await movieService.removeFromWatchlist(id);
        if (response.success) {
          updateUser({ watchlist: response.data });
        }
      } else {
        const response = await movieService.addToWatchlist(id);
        if (response.success) {
          updateUser({ watchlist: response.data });
        }
      }
    } catch (error) {
      console.error("Failed to update watchlist:", error);
    } finally {
      setIsAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-premium-dark flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!movie) {
    return <div className="text-white text-center pt-32">Movie not found</div>;
  }

  return (
    <div className="min-h-screen bg-premium-dark pb-20">
      {/* Player Section */}
      <div className="relative w-full aspect-video bg-black pt-16 lg:pt-20">
        <div className="absolute top-20 left-4 z-50">
          <Link to="/" className="text-white hover:text-primary transition-colors flex items-center gap-2 bg-black/50 p-2 rounded-full backdrop-blur-md">
            <ArrowLeft className="w-6 h-6" />
          </Link>
        </div>
        
        {user?.plan?.toLowerCase() === 'basic' && windowWidth >= 1024 ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900 z-40 mt-16 lg:mt-20 border-t border-white/10">
            <div className="bg-red-500/20 p-4 rounded-full mb-4">
              <Play className="w-12 h-12 text-red-500" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2 text-center px-4">Basic Plan is Mobile & Tablet Only</h2>
            <p className="text-slate-400 max-w-md text-center mb-6">
              Your current Basic plan does not support Desktop playback. Please upgrade to Standard or Premium to watch on PC.
            </p>
            <Link to="/pricing" className="btn-primary">
              Upgrade Plan
            </Link>
          </div>
        ) : (
          <iframe
            src={`${movie.videoUrl}?autoplay=1&rel=0&modestbranding=1`}
            title={movie.title}
            className="w-full h-full object-cover"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        )}
      </div>

      {/* Details Section */}
      <div className="container mx-auto px-4 lg:px-8 mt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          <div className="lg:col-span-2 space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold font-display text-white">
              {movie.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-slate-300 text-sm font-medium">
              <span className="text-green-500 font-bold">98% Match</span>
              <span>{movie.releaseYear}</span>
              <span className="border border-slate-600 px-2 py-0.5 rounded">{movie.maturityRating}</span>
              <span>{movie.duration}</span>
              <span className="border border-primary text-primary font-bold px-2 py-0.5 rounded text-xs tracking-wider">
                {user?.plan?.toLowerCase() === 'premium' ? '4K HDR' : user?.plan?.toLowerCase() === 'standard' ? '1080p HD' : '720p HD'}
              </span>
              {user?.plan?.toLowerCase() === 'premium' && (
                <span className="bg-primary/20 text-primary font-bold px-2 py-0.5 rounded text-xs tracking-wider">
                  SPATIAL AUDIO
                </span>
              )}
            </div>

            <p className="text-lg text-slate-300 leading-relaxed">
              {movie.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button 
                onClick={toggleWatchlist} 
                disabled={isAdding}
                className="flex flex-col items-center gap-2 text-slate-400 hover:text-white transition-colors group"
              >
                <div className={`bg-white/10 p-3 rounded-full group-hover:bg-white/20 transition-colors ${isInWatchlist ? 'text-primary' : ''}`}>
                  {isAdding ? (
                    <div className="w-6 h-6 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  ) : isInWatchlist ? (
                    <Check className="w-6 h-6" />
                  ) : (
                    <Plus className="w-6 h-6" />
                  )}
                </div>
                <span className="text-xs font-semibold">My List</span>
              </button>
              <button className="flex flex-col items-center gap-2 text-slate-400 hover:text-white transition-colors group">
                <div className="bg-white/10 p-3 rounded-full group-hover:bg-white/20">
                  <ThumbsUp className="w-6 h-6" />
                </div>
                <span className="text-xs font-semibold">Rate</span>
              </button>
              <button className="flex flex-col items-center gap-2 text-slate-400 hover:text-white transition-colors group">
                <div className="bg-white/10 p-3 rounded-full group-hover:bg-white/20">
                  <Share2 className="w-6 h-6" />
                </div>
                <span className="text-xs font-semibold">Share</span>
              </button>
              
              <button 
                onClick={() => alert(`Starting secure download in ${user?.plan?.toLowerCase() === 'premium' ? '4K' : user?.plan?.toLowerCase() === 'standard' ? '1080p' : '720p'} format... Allowed by your ${user?.plan} plan.`)}
                className="flex flex-col items-center gap-2 text-slate-400 hover:text-white transition-colors group ml-auto mr-4"
              >
                <div className="bg-primary/20 text-primary p-3 rounded-full group-hover:bg-primary/30">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                </div>
                <span className="text-xs font-semibold text-primary">Download</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-4 text-sm">
            <div>
              <span className="text-slate-500">Genres: </span>
              <span className="text-slate-300">
                {movie.genres?.join(", ") || "Action, Sci-Fi"}
              </span>
            </div>
            <div>
              <span className="text-slate-500">Cast: </span>
              <span className="text-slate-300">
                Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page
              </span>
            </div>
            <div>
              <span className="text-slate-500">Director: </span>
              <span className="text-slate-300">
                Christopher Nolan
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
