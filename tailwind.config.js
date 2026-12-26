/** @type {import('tailwindcss').Config} */

/**
 * 色板全部走 CSS 变量（见 src/index.css 的 :root / .dark 两套通道值），
 * 深浅色切换只需给 <html> 加 .dark，组件里不用写 dark: 变体。
 * rgb(... / <alpha-value>) 保留 bg-accent/50 这类透明度写法。
 * 未接入变量的色阶（brand-200…600/900、accent-400/700…900、brand-950）当前代码未使用，
 * 其中 950 刻意保持深色不翻转——它只用于遮罩层。
 */
const cv = (name) => `rgb(var(${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: cv('--c-brand'),
          50: cv('--c-brand-50'),
          100: cv('--c-brand-100'),
          200: '#B9CCE0',
          300: '#8AA8C6',
          400: '#5A82AA',
          500: '#38648E',
          600: '#234C74',
          700: cv('--c-brand-700'),
          800: cv('--c-brand-800'),
          900: '#0A2540',
          950: '#061829',
          solid: {
            DEFAULT: cv('--c-brand-solid'),
            hover: cv('--c-brand-solid-hover'),
          },
        },
        accent: {
          DEFAULT: cv('--c-accent'),
          50: cv('--c-accent-50'),
          100: cv('--c-accent-100'),
          200: cv('--c-accent-200'),
          300: cv('--c-accent-300'),
          400: '#5590EF',
          500: '#1D6AE5',
          600: cv('--c-accent-600'),
          700: '#124497',
          800: '#103A7C',
          900: '#0E3164',
          solid: {
            DEFAULT: cv('--c-accent-solid'),
            hover: cv('--c-accent-solid-hover'),
          },
        },
        ink: {
          DEFAULT: cv('--c-ink'),
          soft: cv('--c-ink-soft'),
          mute: cv('--c-ink-mute'),
          faint: cv('--c-ink-faint'),
        },
        paper: {
          DEFAULT: cv('--c-paper'),
          raised: cv('--c-paper-raised'),
          sunken: cv('--c-paper-sunken'),
        },
        line: {
          DEFAULT: cv('--c-line'),
          strong: cv('--c-line-strong'),
        },
        success: {
          DEFAULT: cv('--c-success'),
          soft: cv('--c-success-soft'),
          solid: cv('--c-success-solid'),
        },
        warning: {
          DEFAULT: cv('--c-warning'),
          soft: cv('--c-warning-soft'),
          solid: cv('--c-warning-solid'),
        },
        danger: {
          DEFAULT: cv('--c-danger'),
          soft: cv('--c-danger-soft'),
          solid: {
            DEFAULT: cv('--c-danger-solid'),
            hover: cv('--c-danger-solid-hover'),
          },
        },
        info: { DEFAULT: cv('--c-accent'), soft: cv('--c-accent-50') },
        tongji: { DEFAULT: cv('--c-tongji'), soft: cv('--c-tongji-soft') },
        pku: { DEFAULT: cv('--c-pku'), soft: cv('--c-pku-soft') },
        violet: { DEFAULT: cv('--c-violet'), soft: cv('--c-violet-soft') },
      },
      fontFamily: {
        sans: [
          'Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI',
          'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'sans-serif',
        ],
        serif: ['Georgia', 'Times New Roman', 'Songti SC', 'SimSun', 'serif'],
        mono: ['SF Mono', 'Cascadia Code', 'Consolas', 'Menlo', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgb(var(--c-shadow) / var(--a-shadow-card))',
        pop: '0 4px 16px rgb(var(--c-shadow) / var(--a-shadow-pop)), 0 1px 3px rgb(var(--c-shadow) / var(--a-shadow-pop-soft))',
        modal: '0 16px 48px rgb(var(--c-shadow) / var(--a-shadow-modal))',
      },
      borderRadius: {
        DEFAULT: '8px',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.97) translateY(4px)' },
          to: { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        'slide-in-left': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(0)' },
        },
        'slide-in-right': {
          from: { opacity: '0', transform: 'translateX(24px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.4s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.2s ease both',
        'scale-in': 'scale-in 0.18s cubic-bezier(0.22, 1, 0.36, 1) both',
        'slide-in-left': 'slide-in-left 0.25s cubic-bezier(0.22, 1, 0.36, 1) both',
        'slide-in-right': 'slide-in-right 0.22s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
}