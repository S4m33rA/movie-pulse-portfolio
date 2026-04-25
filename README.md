# Movie Pulse (Portfolio Project)

Movie Pulse is a Next.js website that shows:

- Latest popular movies (auto-updated from TMDB)
- Movie descriptions and metadata
- Audience reviews
- YouTube trailer embeds when available

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- TMDB API

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment file:

```bash
cp .env.example .env.local
```

3. Add your TMDB API key in `.env.local`:

```bash
TMDB_API_KEY=your_tmdb_api_key_here
```

4. Run the app:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## How Updates Work

Data is fetched from TMDB using Next.js server components with revalidation every hour. As TMDB updates with new releases and popularity changes, your site content updates automatically.

## Portfolio Notes

This project is built to show production-ready skills:

- API integration and secure environment configuration
- Dynamic routing (`/movie/[id]`)
- Responsive UI with modern design
- Server-rendered data fetching and caching
