/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // primary colors
        Beige: {
          100: "#F8F4F0",
          500: "#98908B",
        },

        Grey: {
          100: "F2F2F2",
          300: "#B3B3B3",
          500: "#696868",
          900: "#201F24",
        },

        // secondary colors
        Green: "#277C78",
        Yellow: "#F2CDAC",
        Cyan: "#82C9D7",
        Navy: "#626070",
        Red: "#C94736",
        Purple: "#826CB0",

        // other colors
      },
      fontFamily: {
        quicksand: ["Quicksand-Regular", "sans-serif"],
        "quicksand-bold": ["Quicksand-Bold", "sans-serif"],
        "quicksand-semibold": ["Quicksand-SemiBold", "sans-serif"],
        "quicksand-light": ["Quicksand-Light", "sans-serif"],
        "quicksand-medium": ["Quicksand-Medium", "sans-serif"],
      },
    },
  },
  plugins: [],
};
