# Sinharaja Project Notes

## Current Repo

- GitHub repo: `https://github.com/Chamod88/SinharajaNew123.git`
- Main branch: `main`
- Phase 1 production cleanup was committed and pushed.
- Important local-only files may still exist:
  - `.kilo/`
  - `client/src/assets/Logo/sd.png`
  - `client/src/assets/Logo/ty.png`

## Phase 1 Summary

Production cleanup prepared the app for deployment infrastructure.

Completed items:

- Added frontend production env files:
  - `client/.env.production`
  - `admin/.env.production`
- Added server production env template:
  - `server/.env.production.example`
- Added server health/status endpoints:
  - `GET /health`
  - `GET /ready`
  - `GET /api/status`
- Moved important secrets/config to environment variables:
  - MongoDB URI
  - JWT secret
  - Cloudinary keys
  - email credentials
  - allowed CORS origins
- Added/cleaned production Express behavior:
  - `helmet`
  - rate limiting
  - auth route rate limiting
  - CORS whitelist from `CORS_ORIGINS`
  - request logging
  - centralized error handling

Key files:

- `server/index.js`
- `server/config/env.js`
- `server/config/db.js`
- `server/middleware/coreOptions.js`
- `server/middleware/errorHandler.js`
- `server/middleware/rateLimiter.js`
- `server/routes/authRoutes.js`
- `server/.env.production.example`

## Phase 2 Plan: Automated Tests

Goal: CI should prove the app works before deployment with one command.

Backend tests:

- Auth tests: login, invalid login, protected route access.
- Reservation API tests: create, read, update/cancel reservation.
- Availability tests: check available/unavailable date ranges.
- Invoice tests: create invoice and verify totals/basic fields.

Frontend tests:

- Client production build test.
- Admin production build test.
- Basic route rendering tests only if needed.

Playwright E2E tests:

- Public site loads.
- Availability check works.
- Admin login works.
- Create reservation flow works.
- Invoice page opens.

Target CI command:

```bash
npm run test:ci
```

## Before Formatting Windows

Do this before reinstalling Windows:

1. Make sure important commits are pushed:

```bash
git status
git push
```

2. Back up ignored secret files manually:

```txt
client/.env
admin/.env
server/.env
```

3. Save secret values somewhere private:

- MongoDB URI
- JWT secret
- Cloudinary credentials
- SMTP/email credentials
- default admin email/password
- deployment provider login details

4. Decide what to do with local-only files:

```txt
.kilo/
client/src/assets/Logo/sd.png
client/src/assets/Logo/ty.png
```

Commit them if they are important. Ignore or discard them if they are not.

## After Reinstalling Windows

Install:

- Git
- Node.js 20.x
- VS Code
- MongoDB tools only if needed locally

Clone the repo:

```bash
git clone https://github.com/Chamod88/SinharajaNew123.git
cd SinharajaNew123
```

Install dependencies:

```bash
cd server
npm install

cd ../client
npm install

cd ../admin
npm install
```

Restore secret env files:

```txt
client/.env
admin/.env
server/.env
```

Then run the apps using the scripts in each folder's `package.json`.

## Important Reminder

Codex chat history may not survive a full Windows format. GitHub keeps pushed code, but not this chat. Keep project decisions in files like this one when they matter.
