# State Spaces

CSCI 41 Project Deliverable 2, Group 9 (Cloud 9)

Live: https://state-spaces.vercel.app

## Requirements

- Node.js 20.9 or later
- PostgreSQL 16 or later

## Setup

1. `npm install`
2. `createdb -U postgres state_spaces`
3. Copy `.env.example` to `.env.local` and replace `your-password` with your `postgres` password.
4. `npm run db:reset`
5. `npm run dev`, then open http://localhost:3000

If `createdb` isn't found, run it from `C:\Program Files\PostgreSQL\18\bin` on Windows or `/Library/PostgreSQL/18/bin` on Mac.
