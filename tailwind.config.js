/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'canvas': '#F3F4F6',
        'surface': '#FFFFFF',
        'ink-primary': '#111827',
        'ink-muted': '#6B7280',
        'record-red': '#EF4444',
        'wave-blue': '#3B82F6',
      },
      fontFamily: {
        'display': ['"Space Grotesk"', 'sans-serif'],
        'body': ['"Inter"', 'sans-serif'],
        'mono': ['"Space Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
