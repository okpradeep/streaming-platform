import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Movie from "./models/Movie.js";

dotenv.config();

const dummyMovies = 
[
  {
    title: 'Inception',
    description: 'A skilled thief who steals secrets through dream-sharing technology is offered a chance to erase his criminal past by planting an idea into a target’s subconscious.',
    type: 'movie',
    thumbnailUrl: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_QL75_UX380_CR0,0,380,562_.jpg',
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_QL75_UX380_CR0,0,380,562_.jpg',
    videoUrl: 'https://www.youtube.com/embed/YoHD9XEInc0',
    genres: ['Sci-Fi', 'Thriller', 'Action'],
    releaseYear: 2010,
    duration: '2h 28m',
    maturityRating: 'PG-13',
    featured: true
  },
  {
    title: 'Interstellar',
    description: 'A team of astronauts travels through a wormhole in search of a new home for humanity as Earth faces environmental collapse.',
    type: 'movie',
    thumbnailUrl: 'https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg',
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg',
    videoUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    genres: ['Sci-Fi', 'Drama', 'Adventure'],
    releaseYear: 2014,
    duration: '2h 49m',
    maturityRating: 'PG-13',
    featured: false
  },
  {
    title: 'Titanic',
    description: 'Two young lovers from different social classes fall in love aboard the ill-fated RMS Titanic.',
    type: 'movie',
    thumbnailUrl: 'https://m.media-amazon.com/images/M/MV5BYzYyN2FiZmUtYWYzMy00MzViLWJkZTMtOGY1ZjgzNWMwN2YxXkEyXkFqcGc@._V1_QL75_UX380_CR0,2,380,562_.jpg',
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BYzYyN2FiZmUtYWYzMy00MzViLWJkZTMtOGY1ZjgzNWMwN2YxXkEyXkFqcGc@._V1_QL75_UX380_CR0,2,380,562_.jpg',
    videoUrl: 'https://www.youtube.com/embed/kVrqfYjkTdQ',
    genres: ['Romance', 'Drama'],
    releaseYear: 1997,
    duration: '3h 14m',
    maturityRating: 'PG-13',
    featured: false
  },
  {
    title: 'Avengers: Endgame',
    description: 'The Avengers assemble once more to reverse the destruction caused by Thanos and restore balance to the universe.',
    type: 'movie',
    thumbnailUrl: 'https://image.tmdb.org/t/p/w780/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    posterUrl: 'https://image.tmdb.org/t/p/w1280/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg',
    videoUrl: 'https://www.youtube.com/embed/TcMBFSGVi1c',
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    releaseYear: 2019,
    duration: '3h 1m',
    maturityRating: 'PG-13',
    featured: true
  },
  {
    title: 'Joker',
    description: 'A failed comedian spirals into madness and becomes Gotham City’s infamous criminal mastermind.',
    type: 'movie',
    thumbnailUrl: 'https://m.media-amazon.com/images/M/MV5BNzY3OWQ5NDktNWQ2OC00ZjdlLThkMmItMDhhNDk3NTFiZGU4XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg',
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BNzY3OWQ5NDktNWQ2OC00ZjdlLThkMmItMDhhNDk3NTFiZGU4XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg',
    videoUrl: 'https://www.youtube.com/embed/zAGVQLHvwOY',
    genres: ['Crime', 'Drama', 'Thriller'],
    releaseYear: 2019,
    duration: '2h 2m',
    maturityRating: 'R',
    featured: false
  },
  {
    title: 'The Matrix',
    description: 'A hacker discovers reality is a simulation and joins a rebellion against intelligent machines.',
    type: 'movie',
    thumbnailUrl: 'https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg',
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg',
    videoUrl: 'https://www.youtube.com/embed/vKQi3bBA1y8',
    genres: ['Sci-Fi', 'Action'],
    releaseYear: 1999,
    duration: '2h 16m',
    maturityRating: 'R',
    featured: false
  },
  {
    title: 'Spider-Man: No Way Home',
    description: 'Spider-Man seeks help from Doctor Strange after his identity is revealed, leading to multiverse chaos.',
    type: 'movie',
    thumbnailUrl: 'https://image.tmdb.org/t/p/w780/iQFcwSGbZXMkeyKrxbPnwnRo5fl.jpg',
    posterUrl: 'https://image.tmdb.org/t/p/w1280/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg',
    videoUrl: 'https://www.youtube.com/embed/JfVOs4VSpmA',
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    releaseYear: 2021,
    duration: '2h 28m',
    maturityRating: 'PG-13',
    featured: true
  },
  {
    title: 'Black Panther',
    description: 'T’Challa returns to Wakanda to take his rightful place as king but faces challenges from a powerful enemy.',
    type: 'movie',
    thumbnailUrl: 'https://m.media-amazon.com/images/M/MV5BMTg1MTY2MjYzNV5BMl5BanBnXkFtZTgwMTc4NTMwNDI@._V1_QL75_UX380_CR0,0,380,562_.jpg',
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BMTg1MTY2MjYzNV5BMl5BanBnXkFtZTgwMTc4NTMwNDI@._V1_QL75_UX380_CR0,0,380,562_.jpg',
    videoUrl: 'https://www.youtube.com/embed/xjDjIWPwcPU',
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    releaseYear: 2018,
    duration: '2h 14m',
    maturityRating: 'PG-13',
    featured: false
  },
  {
    title: 'Gladiator',
    description: 'A betrayed Roman general seeks revenge against the corrupt emperor who murdered his family.',
    type: 'movie',
    thumbnailUrl: 'https://upload.wikimedia.org/wikipedia/en/f/fb/Gladiator_%282000_film_poster%29.png',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/f/fb/Gladiator_%282000_film_poster%29.png',
    videoUrl: 'https://www.youtube.com/embed/owK1qxDselE',
    genres: ['Action', 'Drama', 'Adventure'],
    releaseYear: 2000,
    duration: '2h 35m',
    maturityRating: 'R',
    featured: true
  },
  {
    title: 'The Shawshank Redemption',
    description: 'Two imprisoned men form a deep friendship while finding hope and redemption inside a brutal prison.',
    type: 'movie',
    thumbnailUrl: 'https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg',
    videoUrl: 'https://www.youtube.com/embed/6hB3S9bIaco',
    genres: ['Drama', 'Crime'],
    releaseYear: 1994,
    duration: '2h 22m',
    maturityRating: 'R',
    featured: false
  },
  {
    title: 'Fight Club',
    description: 'An office worker and a soap maker create an underground fight club that spirals into chaos.',
    type: 'movie',
    thumbnailUrl: 'https://upload.wikimedia.org/wikipedia/en/f/fc/Fight_Club_poster.jpg',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/f/fc/Fight_Club_poster.jpg',
    videoUrl: 'https://www.youtube.com/embed/qtRKdVHc-cE',
    genres: ['Drama', 'Thriller'],
    releaseYear: 1999,
    duration: '2h 19m',
    maturityRating: 'R',
    featured: false
  },
  {
    title: 'The Godfather',
    description: 'The aging patriarch of a crime family transfers control of his empire to his reluctant son.',
    type: 'movie',
    thumbnailUrl: 'https://m.media-amazon.com/images/M/MV5BNGEwYjgwOGQtYjg5ZS00Njc1LTk2ZGEtM2QwZWQ2NjdhZTE5XkEyXkFqcGc@._V1_QL75_UY562_CR8,0,380,562_.jpg',
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BNGEwYjgwOGQtYjg5ZS00Njc1LTk2ZGEtM2QwZWQ2NjdhZTE5XkEyXkFqcGc@._V1_QL75_UY562_CR8,0,380,562_.jpg',
    videoUrl: 'https://www.youtube.com/embed/sY1S34973zA',
    genres: ['Crime', 'Drama'],
    releaseYear: 1972,
    duration: '2h 55m',
    maturityRating: 'R',
    featured: true
  },
  {
    title: 'Mad Max: Fury Road',
    description: 'In a post-apocalyptic wasteland, Max teams up with Furiosa to escape a tyrannical warlord.',
    type: 'movie',
    thumbnailUrl: 'https://upload.wikimedia.org/wikipedia/en/6/6e/Mad_Max_Fury_Road.jpg',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/6/6e/Mad_Max_Fury_Road.jpg',
    videoUrl: 'https://www.youtube.com/embed/hEJnMQG9ev8',
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    releaseYear: 2015,
    duration: '2h 0m',
    maturityRating: 'R',
    featured: false
  },
  {
    title: 'The Prestige',
    description: 'Two rival magicians engage in a dangerous battle to create the ultimate illusion.',
    type: 'movie',
    thumbnailUrl: 'https://m.media-amazon.com/images/M/MV5BMTM3MzQ5MjQ5OF5BMl5BanBnXkFtZTcwMTQ3NzMzMw@@._V1_QL75_UY562_CR0,0,380,562_.jpg',
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BMTM3MzQ5MjQ5OF5BMl5BanBnXkFtZTcwMTQ3NzMzMw@@._V1_QL75_UY562_CR0,0,380,562_.jpg',
    videoUrl: 'https://www.youtube.com/embed/o4gHCmTQDVI',
    genres: ['Drama', 'Mystery', 'Sci-Fi'],
    releaseYear: 2006,
    duration: '2h 10m',
    maturityRating: 'PG-13',
    featured: false
  },
  {
    title: 'La La Land',
    description: 'A jazz musician and an aspiring actress fall in love while pursuing their dreams in Los Angeles.',
    type: 'movie',
    thumbnailUrl: 'https://m.media-amazon.com/images/M/MV5BMzUzNDM2NzM2MV5BMl5BanBnXkFtZTgwNTM3NTg4OTE@._V1_QL75_UX380_CR0,0,380,562_.jpg',
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BMzUzNDM2NzM2MV5BMl5BanBnXkFtZTgwNTM3NTg4OTE@._V1_QL75_UX380_CR0,0,380,562_.jpg',
    videoUrl: 'https://www.youtube.com/embed/0pdqf4P9MB8',
    genres: ['Romance', 'Drama', 'Music'],
    releaseYear: 2016,
    duration: '2h 8m',
    maturityRating: 'PG-13',
    featured: false
  },
  {
    title: 'The Wolf of Wall Street',
    description: 'The rise and fall of a stockbroker whose greed and corruption lead to excess and crime.',
    type: 'movie',
    thumbnailUrl: 'https://m.media-amazon.com/images/M/MV5BMjIxMjgxNTk0MF5BMl5BanBnXkFtZTgwNjIyOTg2MDE@._V1_QL75_UX380_CR0,0,380,562_.jpg',
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BMjIxMjgxNTk0MF5BMl5BanBnXkFtZTgwNjIyOTg2MDE@._V1_QL75_UX380_CR0,0,380,562_.jpg',
    videoUrl: 'https://www.youtube.com/embed/iszwuX1AK6A',
    genres: ['Biography', 'Comedy', 'Crime'],
    releaseYear: 2013,
    duration: '3h 0m',
    maturityRating: 'R',
    featured: true
  },
  {
    title: 'Parasite',
    description: 'A poor family schemes to infiltrate the lives of a wealthy household with unexpected consequences.',
    type: 'movie',
    thumbnailUrl: 'https://m.media-amazon.com/images/M/MV5BYjk1Y2U4MjQtY2ZiNS00OWQyLWI3MmYtZWUwNmRjYWRiNWNhXkEyXkFqcGc@._V1_SX300.jpg',
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BYjk1Y2U4MjQtY2ZiNS00OWQyLWI3MmYtZWUwNmRjYWRiNWNhXkEyXkFqcGc@._V1_SX300.jpg',
    videoUrl: 'https://www.youtube.com/embed/5xH0HfJHsaY',
    genres: ['Thriller', 'Drama'],
    releaseYear: 2019,
    duration: '2h 12m',
    maturityRating: 'R',
    featured: false
  },
  {
    title: 'The Social Network',
    description: 'The story of Facebook’s creation and the personal conflicts that followed its explosive growth.',
    type: 'movie',
    thumbnailUrl: 'https://m.media-amazon.com/images/M/MV5BMjlkNTE5ZTUtNGEwNy00MGVhLThmZjMtZjU1NDE5Zjk1NDZkXkEyXkFqcGc@._V1_SX300.jpg',
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BMjlkNTE5ZTUtNGEwNy00MGVhLThmZjMtZjU1NDE5Zjk1NDZkXkEyXkFqcGc@._V1_SX300.jpg',
    videoUrl: 'https://www.youtube.com/embed/lB95KLmpLR4',
    genres: ['Drama', 'Biography'],
    releaseYear: 2010,
    duration: '2h 0m',
    maturityRating: 'PG-13',
    featured: false
  }
]



const seedDatabase = async () => {
  try {
    await connectDB();
    
    // Clear existing data
    await Movie.deleteMany();
    
    // Insert new data
    await Movie.insertMany(dummyMovies);
    
    console.log("Database seeded successfully with 10 dummy movies!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
