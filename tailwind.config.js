/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#030014",
        secondary: "#151312",
        light: {
          100: "#D6C6FF",
          200: "#A8B5DB",
          300: "#9CA4AB",
        },
        dark: {
          100: "#221f3d",
          200: "#0f0d23",
        },
        accent: "#AB8BFF",
        background: {
          light: "#FFFFFF",
          dark: "#0F0D23",
        },
        surface: {
          light: "#F8F9FA",
          dark: "#1A1625",
        },
        text: {
          primary: {
            light: "#1F2937",
            dark: "#F9FAFB",
          },
          secondary: {
            light: "#6B7280",
            dark: "#D1D5DB",
          },
        },
        border: {
          light: "#E5E7EB",
          dark: "#374151",
        },
      },
    },
  },
  plugins: [],
};
