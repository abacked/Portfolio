/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#050816",
        electric: "#4f9cff",
        cyanGlow: "#45d9ff",
      },
      boxShadow: {
        glow: "0 0 60px rgba(79, 156, 255, 0.24)",
        card: "0 24px 90px rgba(0, 0, 0, 0.35)",
      },
      backgroundImage: {
        "radial-blue": "radial-gradient(circle at top left, rgba(79, 156, 255, 0.24), transparent 34%)",
      },
    },
  },
  plugins: [],
};
