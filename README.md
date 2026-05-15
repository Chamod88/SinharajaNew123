# Sinharaja Geo Dome

Sinharaja Geo Dome is a MERN-based hotel and retreat management system. The project contains a public guest website, an admin dashboard, and an Express API for reservations, availability, packages, add-ons, gallery images, authentication, and invoices.

## Project Structure

```text
.
|-- client/   # Public React website
|-- admin/    # Protected React admin dashboard
`-- server/   # Express + MongoDB API
```

## Features

- Public website pages for home, about, gallery, attractions, contact, and terms.
- Package and gallery content loaded from the API.
- Date and time based availability checks.
- Admin authentication with JWT-protected routes.
- Admin dashboard with reservation overview and availability checks.
- Reservation create, update, cancel, delete, and detail views.
- Availability calendar with date blocking and unblocking.
- Package and add-on management.
- Gallery image upload, ordering, status toggling, and Cloudinary support.
- Invoice creation, invoice-from-reservation flow, PDF generation, payment status updates, and email sending support.

## Tech Stack

### Client

- React 18
- Vite
- Tailwind CSS
- Redux Toolkit
- Ant Design
- Framer Motion
- Swiper

### Admin

- React 18
- Vite
- Material UI
- Redux Toolkit Query
- FullCalendar
- Nivo charts
- date-fns

### Server

- Node.js 20
- Express
- MongoDB and Mongoose
- JWT authentication
- Joi validation
- Cloudinary and Multer uploads
- Nodemailer
- PDFKit Table

## Prerequisites

- Node.js 20.x
- npm
- MongoDB database URI
- Cloudinary account for image uploads
- SMTP credentials if email sending is enabled

## Environment Variables

Create `.env` files in each app folder. Do not commit real `.env` values to Git.

### `server/.env`

```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=30d
JWT_COOKIE_EXPIRE=30
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
DEFAULT_ADMIN_EMAIL=admin@example.com
DEFAULT_ADMIN_PASSWORD=change_this_password

# Required if invoice/password-reset email sending is used
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_smtp_user
SMTP_PASSWORD=your_smtp_password
FROM_NAME=Sinharaja Geo Dome
FROM_EMAIL=no-reply@example.com
```

### `client/.env`

```env
VITE_API_URL=http://localhost:5000
```

### `admin/.env`

```env
VITE_API_URL=http://localhost:5000
VITE_APP_BASE_URL=http://localhost:5000/
```

## Installation

Install dependencies for each part of the project:

```bash
cd server
npm install

cd ../client
npm install

cd ../admin
npm install
```

## Running Locally

Start the API:

```bash
cd server
npm run dev
```

Start the public website in a second terminal:

```bash
cd client
npm run dev
```

Start the admin dashboard in a third terminal:

```bash
cd admin
npm run dev
```

Default local URLs:

- API: `http://localhost:5000`
- Public website: `http://localhost:5173`
- Admin dashboard: Vite will show the local URL in the terminal. If the client is already using `5173`, the admin app will usually start on the next available port.

When the server starts, it connects to MongoDB and creates a default admin user from `DEFAULT_ADMIN_EMAIL` and `DEFAULT_ADMIN_PASSWORD` if no admin exists.

## Available Scripts

### Server

```bash
npm run dev      # Start API with nodemon
npm start        # Start API with node
npm test         # Run Jest tests
npm run lint     # Run ESLint
```

### Client

```bash
npm run dev      # Start Vite dev server
npm run build    # Build production assets
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Admin

```bash
npm run dev      # Start Vite dev server
npm run build    # Build production assets
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Main API Routes

Base URL: `http://localhost:5000`

- `GET /` - API health message.
- `/api/auth` - Admin login, logout, profile, password reset, and registration.
- `/api/reservations` - Reservation management.
- `/api/availability` - Availability checks, calendar data, blocking, and unblocking.
- `/api/packages` - Public package listing and protected admin package management.
- `/api/addons` - Public add-on listing and protected admin add-on management.
- `/api/gallery` - Public gallery listing and protected admin gallery management/uploads.
- `/api/upload` - Protected image upload endpoint.
- `/api/invoices` - Invoice management, PDF generation, email sending, and payment updates.

## Deployment Notes

- The `client` and `admin` apps include `vercel.json` files for Vercel-style SPA routing.
- Set production API URLs in `client/.env` and `admin/.env` before building.
- Set all server environment variables in the hosting provider.
- Ensure production frontend origins are allowed by the server CORS configuration in `server/middleware/coreOptions.js`.
- Keep `.env`, `node_modules`, `dist`, `build`, and generated logs out of Git.

## Git Notes

This repository already includes a `.gitignore` for environment files, dependencies, build outputs, logs, and local editor files. Before pushing, review the staged files and make sure no secrets are included.
