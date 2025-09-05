# Book Finder

Search and discover books using the Open Library API. This React application provides a clean, responsive UI with helpful loading and error states.

## Features

- Search books by title using Open Library's public API
- Clean results list with covers, authors, and first publish year
- Robust loading and error handling states
- Responsive layout with Tailwind CSS (via CDN)
- Lightweight custom utilities in `src/styles/app.css`

## Tech Stack

- React 18 (Create React App tooling via `react-scripts@5`)
- Tailwind CSS via CDN (no build step required for styles)
- Open Library Search API (`https://openlibrary.org/search.json`)

## Getting Started

### Prerequisites

- Node.js 16–18 recommended
- npm 7+

### Installation

```bash
npm install
```

### Development

```bash
npm start
```

Starts the dev server at `http://localhost:3000`.

### Production Build

```bash
npm run build
```

Outputs an optimized production build in the `build/` directory.

### Scripts

- `npm start` / `npm run dev`: Run the development server
- `npm run build`: Create a production build
- `npm test`: Run tests (none defined yet)
- `npm run eject`: Eject CRA configuration (irreversible)

## Project Structure

```
Book finder/
├─ public/
│  └─ index.html          # Tailwind CDN + root mount
├─ src/
│  ├─ components/
│  │  ├─ BookCard.js      # Displays book details
│  │  ├─ BookList.js      # Handles empty/loading/results states
│  │  ├─ ErrorMessage.js  # Dismissible error banner
│  │  └─ SearchBar.js     # Search input and button
│  ├─ hooks/
│  │  └─ useBookSearch.js # Search state and orchestration
│  ├─ styles/
│  │  └─ app.css          # Custom utilities (line clamp, spinner, etc.)
│  ├─ utils/
│  │  └─ api.js           # API client (search, cover URL, author formatting)
│  ├─ App.js              # App layout and wiring
│  └─ index.js            # React entry point
└─ package.json
```

## How It Works

- `src/utils/api.js`
  - `searchBooks(title, options?)`: Calls Open Library Search API with abort/timeout handling and field selection.
  - `getCoverUrl(coverId, size)`: Builds cover image URLs.
  - `formatAuthors(authors, maxAuthors)`: Formats author lists.

- `src/hooks/useBookSearch.js`
  - Manages search state: `books`, `loading`, `error`, `hasSearched`, `currentSearchTerm`.
  - Exposes `searchBooks`, `clearError`, and `resetSearch`.

- UI
  - `SearchBar` triggers searches and disables while loading.
  - `ErrorMessage` shows dismissible errors.
  - `BookList` renders loading/empty/no-results/results states.
  - `BookCard` shows cover, title, authors, and first publish year.

## API Details

- Endpoint: `https://openlibrary.org/search.json`
- Core query params used:
  - `title`: search term
  - `limit`: number of results per page (default 20)
  - `page`: page number (default 1)
  - `fields`: subset of fields to return (e.g., `key,title,author_name,first_publish_year,cover_i`)

Example request:

```
GET https://openlibrary.org/search.json?title=Dune&limit=20&page=1&fields=key,title,author_name,first_publish_year,cover_i
```

The client enforces a 10s timeout and surfaces helpful error messages.

## Styling

- Tailwind via CDN is included in `public/index.html`.
- Additional utilities (line clamp, spinner, scrollbar, focus ring) live in `src/styles/app.css`.

## Troubleshooting

- No results: try a different title; API may not have matching docs.
- Timeout or network errors: check your connection and retry; the client will abort at 10 seconds.
- Port already in use: stop the other process or set `PORT=3001` when starting.

## Roadmap Ideas

- Search by author or subject
- Pagination controls and page size selection
- Book detail view with more metadata

## Contributing

1. Fork the repo
2. Create a feature branch
3. Commit changes with clear messages
4. Open a pull request

## License

No license specified yet. Add a license of your choice (e.g., MIT) if you plan to distribute.

## Acknowledgements

- Data by Open Library (`openlibrary.org`)


