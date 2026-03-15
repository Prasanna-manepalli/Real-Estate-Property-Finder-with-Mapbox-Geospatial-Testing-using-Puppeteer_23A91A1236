# Real Estate Property Finder with Mapbox & Puppeteer

## Overview

This project is a containerized real estate property finder with Mapbox GL JS maps and Puppeteer-based integration tests. It provides:

- Properties listing with map and list views (`/properties`)
- Property detail pages with nearby amenities and Haversine distance
- Advanced search filters including radius and polygon boundary
- Saved searches with restored filters and map view
- A Puppeteer integration test suite that validates map, filters, geospatial search, and saved searches

## Requirements

- Docker and Docker Compose
- A Mapbox access token (for local dev) or the provided mock token for tests

## Environment

Copy `.env.example` to `.env` (or provide env vars directly) and set:

- `MAPBOX_ACCESS_TOKEN`
- `MAPBOX_STYLE`

The test environment expects:

```env
MAPBOX_ACCESS_TOKEN=pk.test.mock-token-for-testing-purposes
MAPBOX_STYLE=mapbox://styles/mapbox/streets-v11
```

## Running the App (Docker)

```bash
docker-compose up -d
```

The app will be available at http://localhost:3006.

## Running Integration Tests (Docker)

With the app and test services defined in `docker-compose.yml`:

```bash
docker-compose up -d
# or run tests explicitly
# docker-compose run --rm puppeteer-integration-tests
```

Test results are written to `test-results/`:

- `integration-report.json`
- `geospatial-test-summary.json`
- `screenshots/` (screenshots from failing tests)

## Local Development (optional)

Install dependencies and run Vite dev server:

```bash
npm install
npm run dev
```

Then open http://localhost:3006.
