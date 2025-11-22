export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // subtle shadows and transition
      boxShadow: {
        'soft': '0 6px 18px rgba(2,6,23,0.3)',
      }
    },
  },
  plugins: [],
};
