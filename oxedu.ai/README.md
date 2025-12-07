# OXEDU AI Educational Agents

A production-ready, responsive single-page website for OXEDU AI Educational Agents. Built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

- 🎨 **Beautiful Design**: Purple gradient hero section with modern UI
- 📱 **Fully Responsive**: Optimized for mobile, tablet, and desktop
- ♿ **Accessible**: WCAG AA compliant with proper ARIA labels and keyboard navigation
- 🎭 **Smooth Animations**: Scroll-triggered reveal animations with IntersectionObserver
- 🧪 **Tested**: Unit tests for main components using Jest and React Testing Library
- 🚀 **Production Ready**: Optimized build with Next.js

## Tech Stack

- **Framework**: Next.js 16.0.4
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Testing**: Jest, React Testing Library
- **Fonts**: Poppins (headings), Inter (body)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd oxedu.ai
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
oxedu.ai/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles and Tailwind imports
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Hero.tsx            # Hero section with CTA
│   ├── WhoAreWe.tsx        # "Who Are We" section
│   ├── FlagshipDiagram.tsx # Triangular diagram component
│   ├── ContactFooter.tsx   # Contact and footer section
│   ├── ModalWaitlist.tsx  # Waitlist signup modal
│   └── Logo.tsx            # SVG logo component
├── hooks/
│   └── useRevealOnScroll.ts # IntersectionObserver hook
├── utils/
│   └── colors.ts           # Color tokens and constants
├── __tests__/              # Unit tests
├── public/                 # Static assets
│   ├── favicon.svg         # Favicon
│   └── logo.svg            # Logo SVG
└── package.json
```

## Components

### Header
Responsive navigation with mobile hamburger menu. Includes smooth scroll to sections.

### Hero
Main hero section with:
- Centered logo
- Large headline "OXEDU AI Educational Agents"
- Descriptive subtext
- "Join The Waitlist" CTA button

### WhoAreWe
Two-column layout (stacks on mobile) featuring:
- Large brand logo on left
- Three feature points with icons on right

### FlagshipDiagram
Interactive triangular diagram showing the "Parent-AI-Student" synergy model:
- Desktop: SVG triangle with three nodes and connecting arrows
- Mobile: Stacked card layout

### ContactFooter
Contact section with:
- Welcome message
- Email contact link
- Footer note

### ModalWaitlist
Accessible modal with:
- Name and email form fields
- Client-side validation
- Success state
- localStorage fallback if API unavailable

## API Integration

The waitlist modal currently uses a placeholder API endpoint (`/api/waitlist`). To integrate with a real service:

1. **Create API Route**: Create `app/api/waitlist/route.ts` in Next.js
2. **Replace in ModalWaitlist.tsx**: Update the fetch URL to your endpoint
3. **Alternative Services**: Consider integrating with:
   - Mailchimp
   - ConvertKit
   - SendGrid
   - Custom backend API

Example API route structure:
```typescript
// app/api/waitlist/route.ts
export async function POST(request: Request) {
  const { name, email } = await request.json();
  // Add to your database/service
  return Response.json({ success: true });
}
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub/GitLab/Bitbucket
2. Import your repository in [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build
4. Deploy!

### Netlify

1. Build the project: `npm run build`
2. In Netlify dashboard:
   - Build command: `npm run build`
   - Publish directory: `.next`
3. Deploy!

### Other Platforms

The project can be deployed to any platform that supports Next.js:
- AWS Amplify
- Railway
- Render
- DigitalOcean App Platform

## Testing

Run tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

## Accessibility

This project follows WCAG AA guidelines:

- ✅ Semantic HTML
- ✅ ARIA labels on interactive elements
- ✅ Keyboard navigation support
- ✅ Focus indicators
- ✅ Color contrast meets AA standards
- ✅ Screen reader friendly
- ✅ Reduced motion support

### Color Contrast

Text colors are chosen to meet WCAG AA contrast ratios:
- White text on purple gradients: 4.5:1+ (AA)
- Body text (rgba(255,255,255,0.78)): Meets contrast requirements

## Design Tokens

### Colors
- `--purple-900`: #0f0212 (near black purple)
- `--purple-700`: #2b063a
- `--magenta-500`: #7a2bb8
- `--pink-400`: #db83ff (accent)

### Typography
- **Headings**: Poppins (weights: 400, 600, 700, 800, 900)
- **Body**: Inter (weights: 400, 500, 600, 700)

### Spacing
- Hero section: `py-28` (112px top/bottom)
- Sections: `py-20` (80px top/bottom)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized images (SVG logos)
- Code splitting with Next.js
- Minimal JavaScript bundle
- CSS-in-JS with Tailwind (purged unused styles)

## Verification Checklist

Use this checklist to verify the implementation matches the design:

- [x] Gradient background with soft glow around hero
- [x] Centered logo above headline
- [x] CTA button with pill shape and glow effect
- [x] "Who Are We" two-column layout with logo left
- [x] Triangular diagram (desktop) or stacked cards (mobile)
- [x] Contact footer with email
- [x] Responsive navigation with hamburger menu
- [x] Smooth scroll animations
- [x] Accessible focus states
- [x] Waitlist modal with validation

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

Private - All rights reserved

## Contact

For business inquiries: info@oxedu.ai

---

**Founded in June 2025, OxEdu AI team hearts with you.** ❤️
