import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Please provide a title"],
    trim: true,
  },
  description: {
    type: String,
    required: [true, "Please provide a description"],
  },
  type: {
    type: String,
    enum: ["movie", "show"],
    required: true,
  },
  thumbnailUrl: {
    type: String,
    required: [true, "Please provide a thumbnail URL"],
  },
  posterUrl: {
    type: String, // Larger banner for hero section
  },
  videoUrl: {
    type: String,
    required: [true, "Please provide a video URL"],
  },
  trailerUrl: {
    type: String,
  },
  genres: [
    {
      type: String,
      required: true,
    }
  ],
  releaseYear: {
    type: Number,
  },
  duration: {
    type: String, // e.g., "1h 45m"
  },
  maturityRating: {
    type: String, // e.g., "PG-13", "R", "TV-MA"
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 10,
  },
  featured: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Movie", movieSchema);
