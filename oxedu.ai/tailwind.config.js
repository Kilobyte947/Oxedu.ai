/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "purple-900": "#0f0212",
        "purple-700": "#2b063a",
        "magenta-500": "#7a2bb8",
        "pink-400": "#db83ff",
        "muted-white": "#efeaff",
      },
    },
  },
  plugins: [],
};
