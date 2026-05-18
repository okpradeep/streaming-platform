import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { User, LogOut, Search, Menu, X, Play } from "lucide-react";

export default function Navigation() {
  const { isAuthenticated, logout, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-premium-dark/90 backdrop-blur-md shadow-xl border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <motion.div whileHover={{ scale: 1.05, rotate: 10 }} className="bg-primary p-2 rounded-xl shadow-[0_0_15px_rgba(229,9,20,0.4)]">
            <Play className="w-5 h-5 text-white fill-white" />
          </motion.div>
          <motion.h1
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold font-display text-white tracking-tight"
          >
            Cine<span className="text-primary">nest</span>
          </motion.h1>
        </Link>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {isAuthenticated && (<div className="flex gap-4">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <Link to="/movies" className="hover:text-white transition-colors">Movies</Link>
              <Link to="/watchlist" className="hover:text-white transition-colors">My List</Link>
              <Link to="/pricing" className="hover:text-white transition-colors text-primary font-semibold">Pricing</Link>
            </div>
          )}
          
          <div className="relative group flex items-center">
            <button className="text-slate-300 hover:text-white transition-colors absolute right-2">
              <Search className="w-5 h-5" />
            </button>
            <input 
              type="text" 
              placeholder="Titles, people, genres" 
              className="bg-black/50 border border-white/20 text-white text-sm rounded-full py-1.5 pl-4 pr-10 w-0 group-hover:w-64 transition-all duration-300 focus:w-64 focus:outline-none focus:border-primary opacity-0 group-hover:opacity-100 focus:opacity-100"
              onKeyDown={(e) => {
                if(e.key === 'Enter') navigate(`/search?q=${e.target.value}`);
              }}
            />
          </div>
          
          {isAuthenticated ? (
            <div className="flex items-center gap-4 ml-2">
              {user?.role === 'admin' && (
                <Link to="/admin" className="text-sm font-semibold text-primary hover:text-red-400 transition-colors">
                  Admin Panel
                </Link>
              )}
              <Link to="/profile" className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors">
                <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center text-primary font-bold">
                  {user?.username?.charAt(0).toUpperCase()}
                </div>
              </Link>
              <button onClick={handleLogout} className="text-slate-400 hover:text-red-400 transition-colors">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/pricing" className="text-sm font-medium hover:text-primary transition-colors">Pricing</Link>
              <Link to="/login" className="btn btn-outline text-sm py-2">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary text-sm py-2">
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-slate-300 hover:text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      
      {/* Mobile Nav Dropdown */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden bg-premium-dark/95 backdrop-blur-xl border-b border-white/10 px-4 py-4 space-y-4"
        >
          {isAuthenticated ? (
            <>
              <Link to="/" className="block text-slate-300 hover:text-white">Home</Link>
              <Link to="/movies" className="block text-slate-300 hover:text-white">Movies</Link>
              <Link to="/watchlist" className="block text-slate-300 hover:text-white">My List</Link>
              <Link to="/pricing" className="block text-primary font-semibold hover:text-white">Pricing</Link>
              <Link to="/profile" className="block text-slate-300 hover:text-white">Profile</Link>
              <button onClick={handleLogout} className="block w-full text-left text-red-400">Logout</button>
            </>
          ) : (
            <div className="flex flex-col gap-2">
              <Link to="/pricing" className="block text-slate-300 hover:text-primary py-2 text-center border border-white/10 rounded-lg">Pricing Plans</Link>
              <Link to="/login" className="btn btn-outline w-full justify-center">Login</Link>
              <Link to="/register" className="btn btn-primary w-full justify-center">Sign Up</Link>
            </div>
          )}
        </motion.div>
      )}
    </motion.nav>
  );
}
