# Renew Yoga

A full-stack rebuild of the Renew Yoga studio website (Salem, MA) for the CS 4550 open-ended final project.

**Live site:** https://your-project.vercel.app
**Design (UML):** see the Design page in this repo's wiki

## Demo logins
- Teacher: `maki` / `renew123` (any teacher's first name works)
- Student: `alex` / `student123`
- Student who hasn't signed the waiver: `taylor` / `student123`

## Tech
- Client: Next.js (App Router), TypeScript, Tailwind CSS, Axios (Vercel)
- Server: Node.js, Express, express-session (Render)
- Database: MongoDB Atlas with Mongoose
- Remote API: Yoga API (https://github.com/alexcumplido/yoga-api) for pose search and details

## Run locally
```
cd server && npm install && npm run dev
cd client && npm install && npm run dev
```
Seed data: `cd server && npx tsx RenewYoga/Database/seed.ts`
