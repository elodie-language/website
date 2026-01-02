# Elodie Website

The official website for Elodie - a programming language made with love.

## Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Tech Stack

- React 19
- TypeScript
- Vite
- CSS Modules

## Project Structure

```
src/
├── components/
│   ├── common/          # Reusable components (Button, Card, Container)
│   ├── layout/          # Layout components (Navbar, Footer)
│   └── sections/        # Page sections (Hero, WhyElodie, etc.)
├── styles/
│   ├── tokens.css       # Design tokens (colors, spacing, etc.)
│   ├── reset.css        # CSS reset
│   ├── typography.css   # Typography styles
│   └── global.css       # Global styles
└── App.tsx              # Main application component
```

## License

MIT
