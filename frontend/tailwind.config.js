/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                'rehab-teal': '#0D9488',
                'rehab-coral': '#F97316',
                'rehab-gray': '#F8FAFC',
                "primary": "#0d968b",
                "coral": "#ff7f6e",
                "deep-teal": "#064e4a",
                "accent-coral": "#F97316",
                "accent-emerald": "#10b981",
                "accent-amber": "#f59e0b",
                "background-light": "#f6f8f8",
                "background-dark": "#102220",
                slate: {
                    bg: '#F8FAFC',
                    text: '#1E293B',
                    50: '#f8fafc',
                    100: '#f1f5f9',
                    200: '#e2e8f0',
                    300: '#cbd5e1',
                    400: '#94a3b8',
                    500: '#64748b',
                    600: '#475569',
                    700: '#334155',
                    800: '#1e293b',
                    900: '#0f172a',
                    950: '#020617',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Inter', 'sans-serif']
            },
            borderRadius: {
                card: '12px',
                btn: '8px',
                "xl": "1.5rem",
            }
        },
    },
    plugins: [
        require('@tailwindcss/forms'),
        require('@tailwindcss/container-queries')
    ],
}
