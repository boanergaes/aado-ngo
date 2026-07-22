# AADO — Access Aid and Development Organization

Professional website for **Access Aid and Development Organization (AADO)**, a youth-led NGO headquartered in Dolo Bay District, Somali Region, Ethiopia.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, TypeScript, Tailwind CSS 4, Vite, React Router |
| Backend (skeleton) | Express.js 5, TypeScript |
| Database (prepared) | PostgreSQL, Prisma ORM |

> **Current status:** Frontend-only implementation with static data from the organization spec. The Express API and Prisma schema are scaffolded for future backend integration.

## Project Structure

```
aado-ngo/
├── client/          # React frontend
├── server/          # Express API skeleton + Prisma
│   └── prisma/      # Database schema
└── package.json     # npm workspaces root
```

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL (only needed when connecting the backend)

### Install & Run Frontend

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Run Backend (optional, skeleton only)

```bash
cp server/.env.example server/.env
# Edit DATABASE_URL when PostgreSQL is ready
npm run dev:server
```

## Pages

| Page | Route |
|------|-------|
| Home | `/` |
| About Us | `/about` |
| Our Story | `/our-story` |
| Strategic Objectives | `/strategic-objectives` |
| What We Do (Programs) | `/programs` |
| Where We Work | `/where-we-work` |
| Our Impact | `/impact` |
| Projects | `/projects` |
| News & Events | `/news-events` |
| Publications | `/publications` |
| Partners & Donors | `/partners` |
| Careers | `/careers` |
| Media Gallery | `/media-gallery` |
| Get Involved | `/get-involved` |
| Contact Us | `/contact` |

## Placeholder Content

Content marked with **`[PLACEHOLDER: ...]`** text or amber **PLACEHOLDER** badges is intentionally temporary. Search the codebase for `[PLACEHOLDER:` to find all items to replace:

- Contact details (phone, email, social media URLs)
- Project listings, news items, publications, partners, careers, media
- Interactive maps
- Donation form / payment gateway
- Contact form & newsletter backend integration

## Build

```bash
npm run build
```

## License

ISC
