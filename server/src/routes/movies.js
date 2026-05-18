import express from "express";
import {
  getMovies,
  getMovie,
  createMovie,
  updateMovie,
  deleteMovie,
  addToWatchlist,
  removeFromWatchlist
} from "../controllers/movieController.js";
import { protect, admin } from "../middleware/auth.js";

const router = express.Router();

router.route("/")
  .get(getMovies)
  .post(protect, admin, createMovie);

router.route("/:id")
  .get(getMovie)
  .put(protect, admin, updateMovie)
  .delete(protect, admin, deleteMovie);

router.route("/:id/watchlist")
  .post(protect, addToWatchlist)
  .delete(protect, removeFromWatchlist);

export default router;
