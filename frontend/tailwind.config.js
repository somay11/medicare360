/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: "#eef7ff",
                    100: "#d9ecff",
                    200: "#bce0ff",
                    300: "#8ecdff",
                    400: "#59aeff",
                    500: "#328afc",
                    600: "#1a68f0",
                    700: "#1251dc",
                    800: "#1442b2",
                    900: "#163a8c",
                    950: "#112456",
                },
                secondary: {
                    50: "#ecfdf5",
                    100: "#d1fae5",
                    200: "#a7f3d0",
                    300: "#6ee7b7",
                    400: "#34d399",
                    500: "#10b981",
                    600: "#059669",
                    700: "#047857",
                    800: "#065f46",
                    900: "#064e3b",
                },
                accent: {
                    50: "#f5f3ff",
                    100: "#ede9fe",
                    200: "#ddd6fe",
                    300: "#c4b5fd",
                    400: "#a78bfa",
                    500: "#8b5cf6",
                    600: "#7c3aed",
                    700: "#6d28d9",
                    800: "#5b21b6",
                    900: "#4c1d95",
                },
                rose: {
                    50: "#fff1f2",
                    100: "#ffe4e6",
                    200: "#fecdd3",
                    300: "#fda4af",
                    400: "#fb7185",
                    500: "#f43f5e",
                    600: "#e11d48",
                    700: "#be123c",
                    800: "#9f1239",
                    900: "#881337",
                },
            },
            fontFamily: {
                sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
            },
            boxShadow: {
                soft: "0 2px 10px rgba(0, 0, 0, 0.04), 0 10px 20px rgba(0, 0, 0, 0.02)",
                card: "0 4px 20px -2px rgba(16, 24, 40, 0.08), 0 2px 6px -2px rgba(16, 24, 40, 0.03)",
                "card-hover": "0 20px 30px -4px rgba(16, 24, 40, 0.12), 0 8px 10px -4px rgba(16, 24, 40, 0.04)",
                glow: "0 0 25px -5px rgba(37, 99, 235, 0.35)",
                "glow-emerald": "0 0 25px -5px rgba(16, 185, 129, 0.35)",
            },
            animation: {
                "fade-in": "fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                "slide-up": "slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                "pulse-subtle": "pulseSubtle 3s infinite ease-in-out",
                "float": "float 4s ease-in-out infinite",
            },
            keyframes: {
                fadeIn: {
                    "0%": { opacity: "0", transform: "scale(0.98)" },
                    "100%": { opacity: "1", transform: "scale(1)" },
                },
                slideUp: {
                    "0%": { transform: "translateY(16px)", opacity: "0" },
                    "100%": { transform: "translateY(0)", opacity: "1" },
                },
                pulseSubtle: {
                    "0%, 100%": { opacity: "1" },
                    "50%": { opacity: "0.7" },
                },
                float: {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-8px)" },
                },
            },
        },
    },
    plugins: [],
};