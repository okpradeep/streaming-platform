import { motion } from "framer-motion";
import { Play, Info, Plus } from "lucide-react";
import { Link } from "react-router-dom";

export default function HeroBanner({ featuredMovie }) {
  if (!featuredMovie) return null;

  return (
    <div className="relative h-[85vh] w-full">
      <div className="absolute inset-0 w-full h-full">
        <img
          src={featuredMovie.posterUrl || featuredMovie.thumbnailUrl || "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop"}
          alt={featuredMovie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="absolute bottom-[20%] left-0 w-full px-4 lg:px-12 z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl"
        >
          {featuredMovie.type === 'show' && (
            <h4 className="text-primary font-bold tracking-widest text-sm mb-2 drop-shadow-md">ORIGINAL SERIES</h4>
          )}
          <h1 className="text-5xl md:text-7xl font-bold font-display text-white mb-4 drop-shadow-xl">
            {featuredMovie.title}
          </h1>
          <p className="text-slate-300 text-lg md:text-xl mb-8 line-clamp-3 drop-shadow-md">
            {featuredMovie.description}
          </p>

          <div className="flex items-center gap-4">
            <Link to={`/watch/${featuredMovie._id}`} className="btn bg-white text-black hover:bg-slate-200 px-8 py-3 rounded-md font-bold flex items-center gap-2">
              <Play className="w-6 h-6 fill-black" /> Play
            </Link>
            <Link to={`/watch/${featuredMovie._id}`} className="btn bg-white/20 text-white backdrop-blur-md hover:bg-white/30 px-8 py-3 rounded-md font-semibold flex items-center gap-2">
              <Info className="w-6 h-6" /> More Info
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
