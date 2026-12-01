# Portfolio

A portfolio website with a [Next.js](https://nextjs.org) frontend and a [Strapi](https://strapi.io) CMS.

## Project structure

```
.
├── web/                  # Next.js frontend
├── cms/                  # Strapi CMS
├── .github/
│   ├── actions/          # Shared composite action (setup-project)
│   └── workflows/        # CI per app (web.yaml, cms.yaml)
├── docker-compose.yaml
└── start.sh              # Starts everything and opens the browser
```

## Requirements

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- For running without Docker: Node.js 24 and pnpm (via `corepack enable`)

## Environment variables

Each app needs its own environment variables. For the CMS, start from the example file:

```bash
cp cms/.env.example cms/.env
```

Fill in the values before starting. Never commit `.env` files.

## Getting started

### Quick start

```bash
./start.sh            # start the containers
./start.sh --build    # rebuild first (after dependency or Dockerfile changes)
```

The script builds and starts the containers in the background, opens both apps in your browser once they respond, and then follows the logs. `Ctrl+C` stops following the logs but leaves the containers running; stop them with `docker compose down`.

If you get `permission denied`, make the script executable once:

```bash
chmod +x start.sh
```

### With Docker

```bash
docker compose up --build
```

| Service      | URL                         |
| ------------ | --------------------------- |
| Web          | http://localhost:3000       |
| Strapi admin | http://localhost:1337/admin |

Stop the containers with:

```bash
docker compose down
```

### Without Docker

Run each app in its own terminal.

```bash
# CMS
cd cms
pnpm install
pnpm develop
```

```bash
# Web
cd web
pnpm install
pnpm dev
```

On the first run, create an administrator account in the Strapi admin panel.

## Scripts

Run these inside `web/` or `cms/`.

| Command                 | Description               |
| ----------------------- | ------------------------- |
| `pnpm run typecheck`    | Check TypeScript types    |
| `pnpm run lint:check`   | Run ESLint                |
| `pnpm run format:check` | Check formatting          |
| `pnpm run build`        | Create a production build |

## Continuous integration

`web` and `cms` each have their own GitHub Actions workflow, which only runs when files for that app change.

1. **Security** and **quality** checks run in parallel (dependency audit, type check, lint, format).
2. The **production build** runs once both succeed.

The workflows use the repository variable `NODE_VERSION`.

## Documentation

- [Next.js documentation](https://nextjs.org/docs)
- [Strapi documentation](https://docs.strapi.io)
