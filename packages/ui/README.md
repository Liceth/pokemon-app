# @pokemon-app/ui

Design system and shared UI components.

## Structure

```
packages/ui/
├── src/
│   ├── components/     # Reusable UI components
│   ├── styles/         # Shared styles, colors, and themes
│   ├── utils/         # Utility functions
│   ├── types/          # TypeScript types
│   └── index.ts        # Main export file
├── package.json
└── tsconfig.json
```

## Typography

The design system includes a complete typography system with 8 variants:

### Headers
- **Headline**: 24px, bold, line-height 32px
- **Subtitle 1**: 14px, bold, line-height 16px
- **Subtitle 2**: 12px, bold, line-height 16px
- **Subtitle 3**: 10px, bold, line-height 16px

### Body
- **Caption**: 8px, regular, line-height 12px
- **Body 1**: 14px, regular, line-height 16px
- **Body 2**: 12px, regular, line-height 16px
- **Body 3**: 10px, regular, line-height 16px

All typography uses the **Poppins** font family.

### Usage

```tsx
import { Headline, Subtitle1, Body1, Caption } from '@pokemon-app/ui';

// Using convenience components
<Headline>Main Title</Headline>
<Subtitle1>Subtitle</Subtitle1>
<Body1>Body text</Body1>
<Caption>Small caption</Caption>

// Using Typography component with variant
import { Typography } from '@pokemon-app/ui';
<Typography variant="headline" as="h1">Title</Typography>
<Typography variant="body1" as="p">Body text</Typography>

// Using Tailwind classes
<h1 className="text-headline">Headline</h1>
<p className="text-body1">Body text</p>
```

## Colors

### Identity
- **Primary**: `#DC0A2D` - Main brand color

### Pokemon Types
All 18 Pokemon types with their official colors:
- Bug, Dark, Dragon, Electric, Fairy, Fighting, Fire, Flying, Ghost, Normal, Grass, Ground, Ice, Poison, Psychic, Rock, Steel, Water

### Grayscale
- Dark: `#212121`
- Medium: `#666666`
- Light: `#E0E0E0`
- Background: `#EFEFEF`
- White: `#FFFFFF`

## Usage

### Import Components

```tsx
import { Button, PokemonTypeBadge } from '@pokemon-app/ui';
```

### Use Colors in Tailwind

```tsx
// Primary color
<div className="bg-primary text-white">Primary</div>

// Pokemon type colors
<div className="bg-pokemon-fire">Fire type</div>
<div className="bg-pokemon-water">Water type</div>

// Grayscale
<div className="bg-gray-background text-gray-dark">Background</div>
```

### Use Color Utilities

```tsx
import { getPokemonTypeColor, getGrayscaleColor } from '@pokemon-app/ui';

const fireColor = getPokemonTypeColor('fire'); // Returns '#F57D31'
const darkGray = getGrayscaleColor('dark'); // Returns '#212121'
```

### Use Utility Functions

```tsx
import { cn } from '@pokemon-app/ui';

// Merge Tailwind classes
const className = cn('base-class', condition && 'conditional-class', 'another-class');
```

## Shadows

The design system includes predefined shadows:

### Drop Shadows
- **2dp**: Light drop shadow
- **6dp**: Medium drop shadow

### Inner Shadow
- **2dp**: Light inner shadow

### Usage

```tsx
// Using Tailwind classes
<div className="shadow-drop-2dp">Light shadow</div>
<div className="shadow-drop-6dp">Medium shadow</div>
<div className="shadow-inner-2dp">Inner shadow</div>

```

## Components

### PokemonTypeBadge
```tsx
<PokemonTypeBadge type="fire" size="md" />
```

### Icons
```tsx
import { YourIcon } from '@pokemon-app/ui';

// Basic usage
<YourIcon />

// With custom size and styling
<YourIcon size={32} className="text-primary" />
```

See `src/components/icons/README.md` for detailed instructions on adding new icons.

## Development

```bash
# Build the package
pnpm build

```

## Adding Components

1. Create component in `src/components/[component-name]/`
2. Export from `src/components/index.ts`
3. The component will be available via `@pokemon-app/ui`
