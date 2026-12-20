/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        command: {
          bg: '#0B1020',
          secondary: '#111827',
          card: '#151E2E',
          cardHover: '#1B273B',
          border: 'rgba(56, 189, 248, 0.15)',
          borderHover: 'rgba(56, 189, 248, 0.4)',
        },
        text: {
          primary: '#F8FAFC',
          secondary: '#94A3B8',
          muted: '#64748B',
        },
        accent: {
          primary: '#38BDF8',
          secondary: '#818CF8',
          success: '#22C55E',
          warning: '#F59E0B',
          danger: '#EF4444',
        },
        navy: {
          950: '#0B1020',
          900: '#111827',
          850: '#131D31',
          800: '#151E2E',
          700: '#1E293B',
          600: '#334155',
        },
        brand: {
          emerald: '#22C55E',
          'emerald-light': '#4ADE80',
          'emerald-dark': '#16A34A',
          cyan: '#38BDF8',
          'cyan-light': '#7DD3FC',
          blue: '#818CF8',
          'blue-light': '#A5B4FC',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'scan': 'scan 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        }
      }
    },
  },
  plugins: [],
}
