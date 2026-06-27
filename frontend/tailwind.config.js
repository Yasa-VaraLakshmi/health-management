/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff8ff",
          100: "#dbeeff",
          500: "#2b88ff",
          700: "#1c5db3",
          900: "#143f75"
        }
      },
      boxShadow: {
        card: "0 10px 25px -12px rgba(14,116,255,.25)"
      }
    }
  }
};

