# Mehrnush Deutsch Website

A separate Next.js application for Mehrnush Tavakoli's German-language education and Germany study/migration consulting services.

> This application intentionally lives in `/website` so the existing DA-RUL research code, datasets, experiments, and model artifacts remain untouched.

## Stack
- Next.js App Router
- React + TypeScript
- Tailwind CSS
- Framer Motion
- PostgreSQL + Prisma (planned for the backend phase)

## Local development
```bash
cd website
npm install
npm run dev
```

Create a local `.env.local` from `.env.example` when database and notification integrations are implemented. Never commit secrets.

## Project status
Initial frontend foundation. Forms, database persistence, authentication, admin dashboard, and production deployment are not yet implemented.
