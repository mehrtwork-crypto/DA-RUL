# Mehrnush Deutsch website

Next.js application for German-language education and Germany study/career pathway consulting.

## Stack
- Next.js 15 / React 19 / TypeScript
- Tailwind CSS 4 and custom responsive design system
- Prisma ORM + PostgreSQL
- Zod request validation
- Optional Telegram Bot API notifications

## Local development
1. Install Node.js 20 or newer.
2. In this directory run `npm install`.
3. Copy `.env.example` to `.env.local` and configure a PostgreSQL connection.
4. Run `npx prisma generate`.
5. Run `npx prisma migrate deploy`.
6. Run `npm run dev` and open http://localhost:3000.

## Environment variables
- `DATABASE_URL`: PostgreSQL connection string.
- `ADMIN_USERNAME` / `ADMIN_PASSWORD`: HTTP Basic credentials for /admin. Use a unique long password and configure both only in the hosting provider's secret environment.
- `TELEGRAM_BOT_TOKEN` / `TELEGRAM_ADMIN_CHAT_ID`: optional server-side notification. Never expose the bot token with a NEXT_PUBLIC_ prefix.
- `NEXT_PUBLIC_SITE_URL`: canonical production site URL.

## Deployment checklist
1. Deploy the `website` directory as the project root in a Node-compatible host (Vercel is supported).
2. Add all environment variables in production settings.
3. Attach a managed PostgreSQL database and verify backups.
4. Run `npx prisma migrate deploy` as a release/build step, then `npx prisma generate`.
5. Verify /, /courses, /services, /blog, /placement and /contact.
6. Verify /admin authentication and submit a test inquiry; confirm it appears in the admin dashboard.
7. Add the custom domain only after DNS is configured at the registrar.
8. Add the sitemap to Google Search Console and verify metadata / canonical domain.

## Important production notes
- Contact requests are stored in PostgreSQL. Telegram alerts are optional and do not determine whether a request is saved.
- The admin dashboard currently uses HTTP Basic authentication configured via hosting environment variables. Put the site behind HTTPS; rotate credentials and use a strong unique password. For a multi-user team, replace this with a full role-based authentication system.
- The placement test is an indicative grammar/vocabulary check, not a validated CEFR assessment.
- Course prices, dates, instructor credentials, testimonials, and any visa/legal claims must be confirmed before publishing. Do not promise admission, employment or visa outcomes.
- The sample articles should be reviewed and expanded with original expert content before indexing.
- The public social links and contact details are project placeholders and should be confirmed before launch.

## Useful commands
```bash
npm run dev
npm run build
npm run lint
npx prisma generate
npx prisma migrate deploy
npx prisma studio
```
