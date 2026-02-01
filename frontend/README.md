# Web Profile Frontend

Frontend application for personal portfolio/CV website built with Next.js, React, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework**: Next.js 14.1+
- **Language**: TypeScript 5+
- **UI Library**: React 18.2+
- **Styling**: Tailwind CSS 3.4+
- **State Management**: TanStack React Query
- **Forms**: React Hook Form + Zod Validation
- **HTTP Client**: Axios
- **Theme**: next-themes (dark mode support)
- **Date Handling**: JavaScript Date API (date-fns optional)

## Project Structure

```
frontend/
├── public/                 # Static assets
│   ├── images/
│   └── fonts/
├── src/
│   ├── app/               # Next.js App Router
│   │   ├── layout.tsx     # Root layout
│   │   ├── globals.css    # Global styles
│   │   └── (pages)/       # Page routes
│   │       ├── page.tsx              # Home
│   │       ├── projects/             # Projects pages
│   │       ├── skills/               # Skills page
│   │       ├── experience/           # Experience page
│   │       ├── contact/              # Contact page
│   │       └── admin/                # Admin pages
│   ├── components/        # React components
│   │   ├── layout/        # Layout components (Header, Footer, etc)
│   │   ├── sections/      # Page sections (Hero, Projects, etc)
│   │   ├── forms/         # Form components
│   │   ├── ui/            # Reusable UI components
│   │   └── common/        # Common components (Cards, Badges, etc)
│   ├── hooks/             # Custom React hooks
│   │   ├── useProfile.ts
│   │   ├── useProjects.ts
│   │   ├── useSkills.ts
│   │   ├── useExperience.ts
│   │   ├── useContactMessages.ts
│   │   └── useAsync.ts
│   ├── services/          # API services
│   │   ├── profileService.ts
│   │   ├── projectService.ts
│   │   ├── skillService.ts
│   │   ├── experienceService.ts
│   │   └── contactService.ts
│   ├── lib/               # Utility libraries
│   │   ├── axios.ts       # Axios configuration
│   │   └── queryClient.ts # React Query configuration
│   ├── utils/             # Utility functions
│   │   ├── constants.ts   # Constants and enums
│   │   ├── validation.ts  # Zod schemas
│   │   ├── formatters.ts  # Formatting utilities
│   │   └── helpers.ts     # Helper functions
│   ├── types/             # TypeScript types
│   │   ├── api.types.ts   # API types
│   │   └── common.types.ts# Common types
│   └── styles/            # Global styles
│       ├── globals.css
│       └── variables.css
├── .env.example           # Environment variables template
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
├── postcss.config.js
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm/yarn
- Backend API running on `http://localhost:3001`

### Installation

1. **Clone and install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` and set:
   - `NEXT_PUBLIC_API_URL`: Backend API URL (default: http://localhost:3001/api)

3. **Start development server**
   ```bash
   npm run dev
   ```
   Application runs on `http://localhost:3000`

4. **Build for production**
   ```bash
   npm run build
   npm start
   ```

## API Integration

### Services Layer

All API calls are organized by resource:

- **Profile**: `profileService.getProfile()`, `updateProfile()`
- **Projects**: `projectService.getProjects()`, `createProject()`, etc.
- **Skills**: `skillService.getSkills()`, `createSkill()`, etc.
- **Experience**: `experienceService.getExperience()`, etc.
- **Contact**: `contactService.sendMessage()`, etc.

### Custom Hooks

Data fetching and mutations are handled through React Query hooks:

```typescript
// Fetching data
const { projects, isLoading, error } = useProjects();

// Mutations
const { mutate: createProject, isPending } = useCreateProject();
```

## Components

### Layout Components
- `Header`: Navigation header
- `Footer`: Footer with links
- `Navigation`: Mobile menu

### Page Components
- `Home`: Homepage with sections
- `Projects`: All projects listing
- `ProjectDetail`: Single project view
- `Skills`: Skills listing
- `Experience`: Experience timeline
- `Contact`: Contact form page

### Admin Components
- `AdminDashboard`: Statistics and quick access
- `AdminProjects`: Project management
- `AdminSkills`: Skills management
- `AdminExperience`: Experience management
- `AdminMessages`: Contact messages

### Common Components
- `ProjectCard`: Project display card
- `SkillBadge`: Skill badge with level
- `ExperienceCard`: Experience card
- `Message`: Contact message display

### UI Components
- `Button`: Reusable button
- `Input`: Text input field
- `Card`: Container card
- `Modal`: Modal dialog
- `Loading`: Loading spinner
- `Toast`: Toast notifications

## Styling

### Tailwind CSS
- Configuration in `tailwind.config.ts`
- Global styles in `src/app/globals.css`
- CSS variables in `src/styles/variables.css`

### Theme
- Light/Dark mode support via `next-themes`
- CSS custom properties for theming
- Responsive design with mobile-first approach

## Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```

### Code Style

- TypeScript for type safety
- ESLint for linting
- Prettier for formatting (configure as needed)
- React hooks for component logic

### Form Validation

Using React Hook Form + Zod for validation:

```typescript
const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(createProjectSchema),
});
```

## TODO Items

### Components
- [ ] Implement all TODO in component files
- [ ] Add dark mode styling
- [ ] Add animations and transitions
- [ ] Implement responsive design

### Utilities
- [ ] Implement formatters (dates, text, etc.)
- [ ] Implement helpers (debounce, throttle, etc.)
- [ ] Add error handling utilities

### Hooks
- [ ] Implement useAsync hook
- [ ] Implement useForm hook
- [ ] Implement useLocalStorage hook
- [ ] Implement useToggle hook

### Pages
- [ ] Add breadcrumb navigation
- [ ] Implement filtering/sorting
- [ ] Add pagination where needed
- [ ] Implement error boundaries

### Features
- [ ] Authentication/login flow
- [ ] Admin authorization checks
- [ ] Search functionality
- [ ] Image optimization
- [ ] SEO optimization
- [ ] Analytics integration

## Performance Optimization

- [ ] Image optimization with Next.js Image
- [ ] Code splitting and lazy loading
- [ ] Caching strategies
- [ ] CSS optimization with Tailwind purging
- [ ] Bundle size analysis

## Deployment

Ready for deployment to:
- Vercel (recommended for Next.js)
- Netlify
- AWS Amplify
- Docker container

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Query](https://tanstack.com/query/latest)
- [React Hook Form](https://react-hook-form.com)
- [Zod](https://zod.dev)

## License

MIT License
