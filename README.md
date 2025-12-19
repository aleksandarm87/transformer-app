# =========================
# README.md
# =========================

# Transformer Dashboard

Frontend web application for visualizing transformer assets data in a table and line chart.

The application is built as a static Single Page Application and packaged for production using Docker.

---

## Tech Stack

- Vue 3 (Composition API)
- TypeScript
- Pinia (state management)
- Tailwind CSS
- Vite
- Vitest
- Chart.js
- Docker
- Nginx (production)

---

## Features

- Table view of transformer assets (name, region, health)
- Line chart visualizing voltage readings over time
- Transformer selection via checkboxes in line chart
- Global state management with Pinia
- Persistent state synchronized via localStorage
- State shared across multiple browser tabs
- Unit tests for core composables and components

---

## Available Scripts

### Local Development

```bash
npm install
npm run dev
```

Starts the Vite development server.

---

### Production Build

```bash
npm run build
```

---

### Preview Production Build

```bash
npm run preview
```

Serves the production build locally for verification.

---

### Run Tests

```bash
npm run test
```

Runs unit tests using Vitest.

```bash
npm run test:coverage
```

Runs tests and generates a coverage report.

---

## Run with Docker

```bash
docker build -t transformer-app .
docker run --name transformer-app -p 8080:80 transformer-app
```

Open the application at:

http://localhost:8080

---

## Notes

- The application is built as a static SPA.
- Global state is managed using Pinia and persisted via localStorage.
- Static assets are served via Nginx inside a Docker container.
- Docker image uses a multi-stage build to keep the final image minimal.

---

