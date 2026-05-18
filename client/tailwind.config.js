/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#e50914", // Netflix-like red, or maybe a vibrant gradient primary
        secondary: "#3b82f6",
        dark: {
          DEFAULT: "#0f172a",
          100: "#1e293b",
          200: "#334155",
          300: "#475569",
          900: "#020617",
        },
        premium: {
          dark: "#0a0a0a", // Deep black for cinematic feel
          card: "rgba(25, 25, 25, 0.6)",
          glass: "rgba(255, 255, 255, 0.05)",
        }
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Outfit", "sans-serif"], // For headings
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(to top, rgba(10,10,10,1) 0%, rgba(10,10,10,0) 100%)',
      }
    },
  },
  plugins: [],
};
