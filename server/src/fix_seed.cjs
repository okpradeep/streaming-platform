const fs = require('fs');
const path = require('path');
const mapping = {
  'Inception': 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_QL75_UX380_CR0,0,380,562_.jpg',
  'Interstellar': 'https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg',
  'Titanic': 'https://m.media-amazon.com/images/M/MV5BYzYyN2FiZmUtYWYzMy00MzViLWJkZTMtOGY1ZjgzNWMwN2YxXkEyXkFqcGc@._V1_QL75_UX380_CR0,2,380,562_.jpg',
  'Avengers: Endgame': 'https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_QL75_UX380_CR0,0,380,562_.jpg',
  'Joker': 'https://m.media-amazon.com/images/M/MV5BNzY3OWQ5NDktNWQ2OC00ZjdlLThkMmItMDhhNDk3NTFiZGU4XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg',
  'The Matrix': 'https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg',
  'Spider-Man: No Way Home': 'https://m.media-amazon.com/images/M/MV5BZWMyYzFjYTYtNTRjZi00NjU2LWE2ZTEtZjY3ZWI2ZjJmYjk2XkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg',
  'Black Panther': 'https://m.media-amazon.com/images/M/MV5BMTg1MTY2MjYzNV5BMl5BanBnXkFtZTgwMTc4NTMwNDI@._V1_QL75_UX380_CR0,0,380,562_.jpg',
  'Gladiator': 'https://m.media-amazon.com/images/M/MV5BYWQ4YmNjYjEtOWE1Zi00Y2U4LWI4NTAtMTU0OTRmNzFhNmYwXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg',
  'The Shawshank Redemption': 'https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg',
  'Fight Club': 'https://m.media-amazon.com/images/M/MV5BMTI5Mjg1MzM4OV5BMl5BanBnXkFtZTcwNDgwMTI0NA@@._V1_QL75_UX380_CR0,0,380,562_.jpg',
  'The Godfather': 'https://m.media-amazon.com/images/M/MV5BNGEwYjgwOGQtYjg5ZS00Njc1LTk2ZGEtM2QwZWQ2NjdhZTE5XkEyXkFqcGc@._V1_QL75_UY562_CR8,0,380,562_.jpg',
  'Mad Max: Fury Road': 'https://m.media-amazon.com/images/M/MV5BZDRkODJhOTgtOTc1OC00NTgzLTk4NjItNDgxZDY4YjlmNDY2XkEyXkFqcGc@._V1_SX300.jpg',
  'The Prestige': 'https://m.media-amazon.com/images/M/MV5BMTM3MzQ5MjQ5OF5BMl5BanBnXkFtZTcwMTQ3NzMzMw@@._V1_QL75_UY562_CR0,0,380,562_.jpg',
  'La La Land': 'https://m.media-amazon.com/images/M/MV5BMzUzNDM2NzM2MV5BMl5BanBnXkFtZTgwNTM3NTg4OTE@._V1_QL75_UX380_CR0,0,380,562_.jpg',
  'The Wolf of Wall Street': 'https://m.media-amazon.com/images/M/MV5BMjIxMjgxNTk0MF5BMl5BanBnXkFtZTgwNjIyOTg2MDE@._V1_QL75_UX380_CR0,0,380,562_.jpg',
  'Parasite': 'https://m.media-amazon.com/images/M/MV5BYjk1Y2U4MjQtY2ZiNS00OWQyLWI3MmYtZWUwNmRjYWRiNWNhXkEyXkFqcGc@._V1_SX300.jpg',
  'The Social Network': 'https://m.media-amazon.com/images/M/MV5BMjlkNTE5ZTUtNGEwNy00MGVhLThmZjMtZjU1NDE5Zjk1NDZkXkEyXkFqcGc@._V1_SX300.jpg'
};

const file = path.join(__dirname, 'seed.js');
let content = fs.readFileSync(file, 'utf8');

for (const title in mapping) {
  const url = mapping[title];
  // Replace thumbnailUrl and posterUrl for this specific title
  const regex = new RegExp(`(title:\\s*['\"]${title.replace(':', '\\\\:')}['\"][\\s\\S]*?thumbnailUrl:\\s*['\"])(.*?)(['\"][\\s\\S]*?posterUrl:\\s*['\"])(.*?)(['\"])`, 'g');
  content = content.replace(regex, `$1${url}$3${url}$5`);
}

fs.writeFileSync(file, content);
console.log('Successfully updated all URLs to OMDB URLs!');
