# Weather Trackers

## Environment Variables

Before starting the project, create a `.env` file in the project root and copy the variables from `.env.example`:

```bash
cp .env.example .env
```

## Requirements

- Node.js 20+
- npm 10+

## Installation

Install project dependencies:

```bash
npm install
```

## Available Scripts

### Run development server

```bash
npm run dev
```

Starts the application in development mode using Vite.

### Build for production

```bash
npm run build
```

Runs TypeScript compilation and creates an optimized production build.

### Run ESLint

```bash
npm run lint
```

Checks the project for linting issues.

### Preview production build

```bash
npm run preview
```

Runs a local server to preview the production build.
