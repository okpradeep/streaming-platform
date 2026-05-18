import Movie from "../models/Movie.js";
import User from "../models/User.js";

// @desc    Get all movies
// @route   GET /api/movies
// @access  Public
export const getMovies = async (req, res) => {
  try {
    const { type, genre, search, featured, limit } = req.query;
    
    let query = {};
    if (type) query.type = type;
    if (genre) query.genres = genre;
    if (featured) query.featured = featured === 'true';
    if (search) query.title = { $regex: search, $options: 'i' };

    let moviesQuery = Movie.find(query).sort({ createdAt: -1 });
    
    if (limit) {
      moviesQuery = moviesQuery.limit(parseInt(limit));
    }

    const movies = await moviesQuery;
    res.status(200).json({ success: true, count: movies.length, data: movies });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single movie
// @route   GET /api/movies/:id
// @access  Public
export const getMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ success: false, message: "Movie not found" });
    }
    res.status(200).json({ success: true, data: movie });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new movie
// @route   POST /api/movies
// @access  Private/Admin
export const createMovie = async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json({ success: true, data: movie });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update movie
// @route   PUT /api/movies/:id
// @access  Private/Admin
export const updateMovie = async (req, res) => {
  try {
    const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!movie) {
      return res.status(404).json({ success: false, message: "Movie not found" });
    }
    res.status(200).json({ success: true, data: movie });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete movie
// @route   DELETE /api/movies/:id
// @access  Private/Admin
export const deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ success: false, message: "Movie not found" });
    }
    await movie.deleteOne();
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add to watchlist
// @route   POST /api/movies/:id/watchlist
// @access  Private
export const addToWatchlist = async (req, res) => {
  try {
    let user = await User.findById(req.user.id);
    const movieId = req.params.id;

    if (!user.watchlist.some(id => id.toString() === movieId.toString())) {
      user.watchlist.push(movieId);
      await user.save();
    }
    
    user = await User.findById(req.user.id).populate('watchlist');
    res.status(200).json({ success: true, data: user.watchlist });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Remove from watchlist
// @route   DELETE /api/movies/:id/watchlist
// @access  Private
export const removeFromWatchlist = async (req, res) => {
  try {
    let user = await User.findById(req.user.id);
    const movieId = req.params.id;

    user.watchlist = user.watchlist.filter(id => id.toString() !== movieId);
    await user.save();
    
    user = await User.findById(req.user.id).populate('watchlist');
    res.status(200).json({ success: true, data: user.watchlist });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
