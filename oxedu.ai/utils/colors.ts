// Color tokens for the OXEDU design system
export const colors = {
  purple: {
    900: '#0f0212', // near black purple
    700: '#2b063a',
    500: '#7a2bb8', // magenta-500
  },
  pink: {
    400: '#db83ff', // accent, subtle glow
  },
  white: {
    muted: '#efeaff', // text highlights
    pure: '#ffffff',
  },
  text: {
    headline: '#ffffff',
    body: 'rgba(255,255,255,0.78)',
  },
} as const;

// Gradient backgrounds
export const gradients = {
  hero: 'radial-gradient(ellipse at center, #7a2bb8 0%, #2b063a 50%, #0f0212 100%)',
  cta: 'linear-gradient(to right, #7a2bb8, #db83ff)',
} as const;

