# Cinenest (Full-Stack Streaming Platform)

Cinenest is a premium, fully-functional full-stack movie streaming web application inspired by Netflix. It features dynamic routing, robust user authentication, subscription-based feature enforcement, and a sleek dark-mode UI with smooth animations.

---

## 🛠 Tech Stack

**Frontend (Client)**
* **React.js & Vite:** Extremely fast, modern component-based architecture.
* **Tailwind CSS:** Utility-first CSS framework used to build the responsive, premium dark-mode interface.
* **Framer Motion:** Used for smooth micro-animations (e.g., hover effects, page transitions).
* **React Router DOM:** Client-side routing for seamless, single-page application navigation without reloading.
* **Context API:** Global state management to track the logged-in user, their subscription plan, and their synchronized "My List" watchlist.

**Backend (Server)**
* **Node.js & Express.js:** Handles the RESTful API endpoints for movies, users, and authentication.
* **MongoDB & Mongoose:** NoSQL database used to flexibly store User profiles, Subscription States, and Movie metadata.
* **JSON Web Tokens (JWT) & bcryptjs:** Secure password hashing and stateless authentication.

---

## 🚀 Key Features to Highlight to Your Professor

### 1. Subscription & Access Control (RBAC)
Cinenest utilizes a complex Role and Subscription-Based Access Control system:
* **The Flow:** When a user logs in, the `ProtectedRoute` component checks if they have an active subscription. If not, they are forcefully redirected to the `/pricing` page.
* **Tiered Features:** Plans are dynamically enforced. For example, if a user selects the **Basic Plan (Mobile & Tablet Only)** but attempts to play a movie on a wide desktop screen, the React frontend detects the screen width (`window.innerWidth`) and actively blocks the video player with an "Upgrade Required" overlay.
* **Dynamic Badges:** Movie metadata (like HD, 1080p, 4K HDR, and Spatial Audio) dynamically changes in the UI based strictly on the user's current database plan.

### 2. Global State Management (Watchlist)
* The "My List" functionality uses React's `useContext`. When a user clicks "Add to List" on a movie, an API call is made to the Express backend. Once MongoDB confirms the save, the global React Context updates instantly, changing the `+` icon to a `✓` across all instances of the app without a page refresh.

### 3. Real-Time Profile Updates
* Users have a fully interactive profile dashboard where they can update their Username, Email, and Password.
* The system elegantly falls back to previous values if inputs are left blank (e.g., leaving the password blank safely retains the old password hash).

### 4. Dynamic Seeding & Database Management
* The application includes a custom `seed.js` script. Instead of relying on volatile APIs like TMDB (which often block student projects with 403 Forbidden hotlink errors), the database is seeded with high-quality, stable image links from Wikimedia Commons and OMDB. This guarantees the platform always looks professional during presentations.

### 5. Advanced UI/UX
* **Glassmorphism:** Navigation bars and modals use backdrop-blur effects.
* **Categorization:** Movies are dynamically filtered on the frontend using JavaScript array methods (`.filter()`) to instantly sort data by genres like Sci-Fi, Action, and Drama.
* **Responsive Design:** The layout automatically converts from multi-column grids on Desktop to touch-friendly rows on Mobile.

---

## 💻 How to Run the Project Locally

1. Ensure MongoDB is running and your `.env` connection strings are set.
2. Install dependencies for both folders:
   `cd client && npm install`
   `cd server && npm install`
3. Seed the database with movies:
   `cd server && npm run seed`
4. Start both the frontend and backend servers simultaneously from the root folder:
   `npm run dev`
5. Open your browser to `http://localhost:3000`
