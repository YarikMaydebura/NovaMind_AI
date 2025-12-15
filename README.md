# NovaMind AI

A modern, responsive landing page for an AI assistant platform built with React, Vite, and Tailwind CSS v4.

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **shadcn/ui** - UI component library
- **React Router DOM** - Client-side routing
- **Lucide React** - Icon library

## Features

- Clean, light theme design
- Fully responsive layout
- Smooth animations and transitions
- Glassmorphism effects
- Interactive components (GlowCard, CodeTyping animation)
- Sign In / Sign Up pages
- Modern landing page sections:
  - Hero with animated elements
  - Features showcase
  - How It Works guide
  - Testimonials carousel
  - Pricing plans
  - Call to Action
  - Footer with links

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd NovaMindAI

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── effects/
│   │   ├── CodeTyping.jsx      # Animated code typing effect
│   │   ├── CounterAnimation.jsx # Number counter animation
│   │   └── GlowCard.jsx        # Interactive glow card effect
│   ├── landing/
│   │   ├── CTA.jsx             # Call to action section
│   │   ├── Features.jsx        # Features showcase
│   │   ├── Footer.jsx          # Site footer
│   │   ├── Hero.jsx            # Hero section
│   │   ├── HowItWorks.jsx      # How it works guide
│   │   ├── Navbar.jsx          # Navigation bar
│   │   ├── Pricing.jsx         # Pricing plans
│   │   └── Testimonials.jsx    # Customer testimonials
│   └── ui/                     # shadcn/ui components
├── lib/
│   └── utils.js                # Utility functions
├── pages/
│   ├── Home.jsx                # Landing page
│   ├── SignIn.jsx              # Sign in page
│   └── SignUp.jsx              # Sign up page
├── App.jsx                     # Main app component with routes
├── index.css                   # Global styles and design tokens
└── main.jsx                    # App entry point
```

## Design System

### Colors

The design uses CSS custom properties for theming:

```css
--background: #ffffff;
--foreground: #0f172a;
--primary: #6366f1;      /* Indigo */
--secondary: #06b6d4;    /* Cyan */
--accent: #ec4899;       /* Pink */
--muted: #f1f5f9;
--muted-foreground: #64748b;
```

### Typography

- **Display Font**: Space Grotesk
- **Body Font**: Inter

### Effects

- **Glass Effect**: Semi-transparent backgrounds with blur
- **Glow Cards**: Interactive cards with mouse-following glow
- **Gradient Text**: Animated gradient text effect
- **Grid Background**: Subtle grid pattern overlay

## Routes

| Path | Component | Description |
|------|-----------|-------------|
| `/` | Home | Landing page |
| `/signin` | SignIn | User sign in |
| `/signup` | SignUp | User registration |

## Customization

### Changing Colors

Edit the CSS variables in `src/index.css`:

```css
:root {
  --primary: #your-color;
  --secondary: #your-color;
  --accent: #your-color;
}
```

### Adding New Sections

1. Create component in `src/components/landing/`
2. Import and add to `src/pages/Home.jsx`

### Modifying Animations

Framer Motion variants can be adjusted in each component. Common patterns:

```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
