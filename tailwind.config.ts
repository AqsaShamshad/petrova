// import { nextui } from "@nextui-org/react";
// import type { Config } from "tailwindcss";

// const config: Config = {
//   content: [
//     "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
//     "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
//     "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
//     "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {
//       gridTemplateColumns: {
//         lg: "240px 2fr 1fr",
//         md: "240px 1fr",
//         sm: "1fr",
//       },
//       colors: {
//         lightWhite: '#FFFFFF',
//         primary: '#88c76a',
//         lightGreen:"#81c272"
//       },
//     },
//   },
//   darkMode: "class",
//   plugins: [nextui(), require("@tailwindcss/typography")],
// };
// export default config;
import { nextui } from "@nextui-org/react";
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      gridTemplateColumns: {
        lg: "240px 2fr 1fr",
        md: "240px 1fr",
        sm: "1fr",
      },
      colors: {
        // 🌿 Primary brand
        primary: {
          DEFAULT: "#88c76a", // your main green
          light: "#a8e48a",   // lighter tint
          dark: "#5f9f45",    // darker shade
        },

        // 🩺 Secondary accent
        secondary: {
          DEFAULT: "#3a6ea5", // deep calming blue
          light: "#5c8cc7",
          dark: "#2a4d73",
        },

        // 🌞 Supporting / Highlights
        accent: {
          yellow: "#f9d65d", // attention, highlights
          teal: "#4cbfa6",   // wellness / trust
        },

        // ⚪ Neutrals (UI surfaces + text)
        neutral: {
          white: "#ffffff",
          light: "#f5f5f5",
          gray: "#9ca3af",
          charcoal: "#374151",
          black: "#111827",
        },

        // 🌙 Status colors
        success: "#16a34a",
        error: "#dc2626",
        warning: "#facc15",
        info: "#3b82f6",
      },
    },
  },
  darkMode: "class",
  plugins: [nextui(), require("@tailwindcss/typography")],
};

export default config;
