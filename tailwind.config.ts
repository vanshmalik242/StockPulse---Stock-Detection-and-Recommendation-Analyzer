import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#081a08", 
        card: "#0d260d",       
        cardHover: "#123012",  
        cardBorder: "#1e401e",
        primary: "#10b981",    
        secondary: "#34d399",  
        textMain: "#f9fafb", 
        textMuted: "#9ca3af", 
        danger: "#ef4444",     
        success: "#22c55e",    
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
};
export default config;
