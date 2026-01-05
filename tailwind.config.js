// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          // Warm Anatolian palette
          bg: "#FFFBF5",        // warm cream background
          surface: "#FFFFFF",   // cards
          border: "#E5E7EB",    // gray-200
          ink: "#0F172A",       // slate-900 (text)
          muted: "#475569",     // slate-600
          soft: "#64748B",      // slate-500

          primary: "#EA580C",   // orange-600 (Pickup / accents)
          primaryHover: "#C2410C", // orange-700
          primarySoft: "#FFF7ED",  // orange-50 background chips

          dark: "#111827",      // slate-900 (Delivery)
          darkHover: "#020617"  // slate-950
        }
      }
    }
  },
  plugins: []
};
