import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // ═══════════════════════════════════════════════════════
      // ORIGINAL PUBLIC SITE TOKENS (DO NOT MODIFY)
      // ═══════════════════════════════════════════════════════
      colors: {
        navy: {
          DEFAULT: "#1A2A5E",
          dark: "#0F1A3E",
          light: "#243474",
        },
        emerald: {
          DEFAULT: "#059669",
          light: "#10B981",
          dark: "#047857",
        },
        gold: {
          DEFAULT: "#D4A853",
          light: "#E0BE7A",
          dark: "#B8923F",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          muted: "#F8F9FB",
          subtle: "#F1F5F9",
        },
        text: {
          primary: "#0F172A",
          secondary: "#64748B",
          muted: "#94A3B8",
        },
        // ═══════════════════════════════════════════════════════
        // ADMIN-ONLY DESIGN TOKENS
        // ═══════════════════════════════════════════════════════
        admin: {
          bg: "#F8FAFC",
          sidebar: "#020617",
          accent: "#3B82F6",
          "accent-hover": "#2563EB",
          success: "#10B981",
          warning: "#F59E0B",
          danger: "#EF4444",
        },
      },
      fontFamily: {
        // Public fonts
        display: ["var(--font-bricolage)", "sans-serif"],
        sans: ["var(--font-jakarta)", "sans-serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
        // Admin fonts
        poppins: ["var(--font-poppins)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        card: "12px",
        button: "8px",
        pill: "999px",
        input: "8px",
      },
      boxShadow: {
        // Public shadows
        card: "0 1px 3px rgba(0,0,0,0.08), 0 8px 24px rgba(0,0,0,0.06)",
        "card-hover": "0 4px 6px rgba(0,0,0,0.04), 0 16px 48px rgba(0,0,0,0.10)",
        button: "0 2px 8px rgba(5,150,105,0.3)",
        nav: "0 1px 3px rgba(0,0,0,0.05)",
        // Admin shadows (elevation system)
        "elevation-1": "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        "elevation-2": "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
        "elevation-3": "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
        "elevation-4": "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
        "glass": "0 8px 32px 0 rgba(0, 0, 0, 0.05)",
        "glow-blue": "0 0 20px rgba(59, 130, 246, 0.4)",
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },
      letterSpacing: {
        display: "-0.02em",
        wide: "0.1em",
      },
      lineHeight: {
        body: "1.7",
      },
      zIndex: {
        dropdown: "50",
        sticky: "100",
        overlay: "200",
        modal: "300",
        toast: "400",
        cmdk: "500",
      },
      animation: {
        // Public animations (DO NOT MODIFY)
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.4s ease forwards",
        "pulse-whatsapp": "pulseWA 2s ease-in-out infinite",
        float: "float 4s ease-in-out infinite",
        // Admin animations
        "slide-in": "slideIn 400ms cubic-bezier(0.16, 1, 0.3, 1)",
        "slide-up": "slideUp 400ms cubic-bezier(0.16, 1, 0.3, 1)",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        // Public keyframes (DO NOT MODIFY)
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        pulseWA: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(37,211,102,0.4)" },
          "50%": { boxShadow: "0 0 0 12px rgba(37,211,102,0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        // Admin keyframes
        slideIn: {
          "0%": { transform: "translateX(10px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        shimmer: {
          from: { backgroundPosition: "200% 0" },
          to: { backgroundPosition: "-200% 0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
