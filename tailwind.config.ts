import type { Config } from 'tailwindcss'
import typography from '@tailwindcss/typography'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        black: '#0a0a0a',
        white: '#f5f5f0',
        'gray-dim': '#1a1a1a',
        'gray-border': 'rgba(255,255,255,0.08)',
        'gray-100': '#e8e8e3',
        'gray-300': '#b0b0aa',
        'gray-500': '#6e6e68',
        'gray-700': '#3a3a36',
      },
      fontSize: {
        hero: ['clamp(44px,9vw,120px)', { lineHeight: '0.95', letterSpacing: '-0.03em' }],
        h2: ['clamp(28px,4vw,64px)', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        h3: ['clamp(18px,2.5vw,26px)', { lineHeight: '1.3' }],
        body: ['clamp(15px,1.5vw,17px)', { lineHeight: '1.75' }],
        label: ['13px', { lineHeight: '1', letterSpacing: '0.18em' }],
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [typography],
}

export default config
