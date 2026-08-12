/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"PingFang SC"', '"HarmonyOS Sans SC"', '"Noto Sans SC"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif']
      },
      colors: {
        ink: {
          900: '#0b0c0e',
          800: '#15171b',
          700: '#1f2228',
          600: '#2a2e36',
          500: '#3a3f49',
          400: '#5b616e',
          300: '#8a909c',
          200: '#b8bcc6',
          100: '#e5e7eb',
          50: '#f4f5f7'
        },
        accent: {
          DEFAULT: '#6366f1',
          soft: '#818cf8',
          deep: '#4f46e5'
        }
      },
      boxShadow: {
        soft: '0 1px 2px rgba(16,24,40,.04), 0 8px 24px rgba(16,24,40,.06)',
        ring: '0 0 0 1px rgba(99,102,241,.12)'
      },
      borderRadius: {
        xl2: '1.25rem'
      },
      backdropBlur: {
        xs: '2px'
      },
      keyframes: {
        fadeup: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        pop: {
          '0%': { opacity: '0', transform: 'scale(.98)' },
          '100%': { opacity: '1', transform: 'scale(1)' }
        }
      },
      animation: {
        fadeup: 'fadeup .35s ease both',
        pop: 'pop .25s ease both'
      }
    }
  },
  plugins: []
}
