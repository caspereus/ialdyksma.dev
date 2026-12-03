// @ts-ignore
import svgToDataUri from 'mini-svg-data-uri';
import type { Config } from 'tailwindcss';
// @ts-ignore
import { default as flattenColorPalette } from 'tailwindcss/lib/util/flattenColorPalette';

interface AddVariablesForColorsParams {
  addBase: (base: Record<string, unknown>) => void;
  theme: (path: string) => Record<string, string>;
}

function addVariablesForColors({ addBase, theme }: AddVariablesForColorsParams) {
  const allColors = flattenColorPalette(theme('colors'));
  const newVars = Object.fromEntries(
    Object.entries(allColors).map(([key, val]) => [`--${key}`, val]),
  );

  addBase({
    ':root': newVars,
  });
}

const config = {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '2rem',
        lg: '4rem',
        xl: '5rem',
        '2xl': '6rem',
      },
    },
    extend: {
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['var(--font-averia-serif-libre)', 'ui-serif', 'Georgia', 'serif'],
        display: ['var(--font-averia-serif-libre)', 'ui-serif', 'Georgia', 'serif'],
      },
      width: {
        91: '22.75rem',
        14: '3.5rem',
      },
      lineHeight: {
        11: '2.75rem',
        12: '3rem',
        13: '3.25rem',
        14: '3.5rem',
        '14.5': '3.625rem',
        15: '3.75rem',
      },
      fontSize: {
        '2.3xl': ['1.75rem', '2.125rem'],
        xxs: ['0.625rem', '0.875rem'],
      },
      backgroundImage: {
        'mobile-container': 'linear-gradient(136deg, #0D79EB 1.6%, rgba(44, 44, 44, 0.00) 48.13%)',
        'mobile-title': 'linear-gradient(180deg, #FFF 35.71%, rgba(117, 117, 117, 0.79) 148.81%)',
        'background-beams':
          'radial-gradient(circle at center, rgba(255, 255, 255, 0.1) 0%, transparent 80%)',
      },
      colors: {
        'pintu-blue': '#0A68F4',
        'pintu-green': '#3DFFB9',
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        light: {
          ink: {
            primary: 'hsl(var(--light-ink-primary))',
            secondary: 'hsl(var(--light-ink-secondary))',
            tertiary: 'hsl(var(--light-ink-tertiary))',
          },
        },
        dark: {
          ink: {
            primary: 'hsl(var(--dark-ink-primary))',
            secondary: 'hsl(var(--dark-ink-secondary))',
            tertiary: 'hsl(var(--dark-ink-tertiary))',
          },
        },
        static: {
          light: 'hsl(var(--static-light))',
          dark: 'hsl(var(--static-dark))',
        },
        ink: {
          primary: 'hsl(var(--ink-primary))',
          secondary: 'hsl(var(--ink-secondary))',
          tertiary: 'hsl(var(--ink-tertiary))',
        },
        canvas: {
          primary: 'hsl(var(--canvas-primary))',
          secondary: 'hsl(var(--canvas-secondary))',
          stain: 'hsl(var(--canvas-stain))',
          elevation: 'hsl(var(--canvas-elevation))',
          outline: 'hsl(var(--canvas-outline))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        danger: {
          DEFAULT: 'hsl(var(--danger))',
          foreground: 'hsl(var(--danger-foreground))',
        },
        success: {
          DEFAULT: 'hsl(var(--success))',
          foreground: 'hsl(var(--success-foreground))',
        },
        warning: {
          DEFAULT: 'hsl(var(--warning))',
          foreground: 'hsl(var(--warning-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        progress: {
          DEFAULT: 'hsl(var(--progress))',
          foreground: 'hsl(var(--progress-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        subdued: {
          primary: 'hsl(var(--subdued-primary))',
          danger: 'hsl(var(--subdued-danger))',
        },
      },
      borderRadius: {
        lg: 'var(--radius-lg)',
        md: 'var(--radius-md)',
        sm: 'var(--radius)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        spotlight: {
          '0%': {
            opacity: '0',
            transform: 'translate(-72%, -62%) scale(0.5)',
          },
          '100%': {
            opacity: '1',
            transform: 'translate(-50%,-40%) scale(1)',
          },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        spotlight: 'spotlight 1s ease .75s 1 forwards',
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
    require('@tailwindcss/typography'),
    addVariablesForColors,
    function ({
      matchUtilities,
      theme,
    }: {
      matchUtilities: (
        patterns: Record<string, (value: string) => Record<string, string>>,
        options: { values: Record<string, string>; type: string },
      ) => void;
      theme: (path: string) => unknown;
    }) {
      matchUtilities(
        {
          'bg-grid': (value: string) => ({
            backgroundImage: `url("${svgToDataUri(
              `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="${value}"><path d="M0 .5H31.5V32"/></svg>`,
            )}")`,
          }),
          'bg-grid-small': (value: string) => ({
            backgroundImage: `url("${svgToDataUri(
              `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="8" height="8" fill="none" stroke="${value}"><path d="M0 .5H31.5V32"/></svg>`,
            )}")`,
          }),
          'bg-dot': (value: string) => ({
            backgroundImage: `url("${svgToDataUri(
              `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="16" height="16" fill="none"><circle fill="${value}" id="pattern-circle" cx="10" cy="10" r="1.6257413380501518"></circle></svg>`,
            )}")`,
          }),
        },
        { values: flattenColorPalette(theme('backgroundColor')), type: 'color' },
      );
    },
  ],
} satisfies Config;

export default config;
