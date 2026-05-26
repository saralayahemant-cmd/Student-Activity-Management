module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Source Sans 3", "system-ui", "sans-serif"],
        heading: ["Nunito", "system-ui", "sans-serif"],
      },
      colors: {
        // Nature & Calm theme colors
        "nature-primary": "#15803D",
        "nature-primary-dark": "#166534",
        "nature-accent": "#0D9488",
        "nature-warm": "#78350F",
        "nature-warm-light": "#FEF3C7",
        "nature-bg": "#F0FDF4",
        "nature-surface": "#FFFFFF",
        "nature-surface-alt": "#DCFCE7",
        "nature-border": "#BBF7D0",
        "nature-text": "#14532D",
        "nature-text-secondary": "#4B7A60",
        "nature-success": "#22C55E",
        "nature-warning": "#EAB308",
        "nature-error": "#DC2626",
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        soft: "0 4px 20px rgba(21, 128, 61, 0.08)",
        card: "0 8px 30px rgba(21, 128, 61, 0.12)",
        md: "0 4px 12px rgba(21, 128, 61, 0.1)",
      },
      lineHeight: {
        tight: "1.2",
        normal: "1.7",
      },
      transitionDuration: {
        200: "200ms",
      },
      fontWeight: {
        800: "800",
        900: "900",
      },
    },
  },
  plugins: [],
};
