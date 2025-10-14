const { fontFamily } = require("tailwindcss/defaultTheme");

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", ...fontFamily.sans],
      },
      colors: {
        primary: "#4F46E5",
        secondary: "#EC4899",
        light: "#F0F4F8",
        dark: "#1F2937",
      },
      textShadow: {
        lg: "0 2px 10px rgba(0, 0, 0, 0.1)",
      },
    },
  },
  plugins: [require("tailwindcss-textshadow")],
};
