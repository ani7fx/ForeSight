import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        mist: "#eef4ff",
        accent: "#155eef",
        teal: "#0f9f8f",
        coral: "#f97360",
        gold: "#f5b700"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(15, 23, 42, 0.08)"
      },
      backgroundImage: {
        grain: "radial-gradient(circle at 20% 20%, rgba(21, 94, 239, 0.14), transparent 32%), radial-gradient(circle at 80% 0%, rgba(15, 159, 143, 0.12), transparent 28%), linear-gradient(180deg, #f8fbff 0%, #ffffff 48%, #f8fafc 100%)"
      }
    }
  },
  plugins: []
};

export default config;
