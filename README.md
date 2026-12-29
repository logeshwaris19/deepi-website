# Deepi's Beauty Parlour & Tailor

A responsive, bilingual (English and Tamil) website for makeup, mehndi, and tailoring services. Customers can browse services, view the gallery, check prices, and send appointment requests. The admin dashboard manages gallery photos, prices, business settings, and bookings.

- **Live website:** [deepi-beauty-parlour.onrender.com](https://deepi-beauty-parlour.onrender.com)
- **Admin dashboard:** [Open admin](https://deepi-beauty-parlour.onrender.com/admin.html)

## Features

- English and Tamil language switcher
- Light and dark themes
- Responsive pages for home, about, makeup, mehndi, tailoring, gallery, pricing, booking, and contact
- Admin dashboard for gallery photos, service prices, and business settings
- Appointment requests saved to the admin inbox and opened in WhatsApp
- Node.js HTTP server with JSON-based configuration and booking API

## Technology

- HTML, CSS, and browser JavaScript
- Node.js (no third-party npm packages required)
- JSON file for runtime configuration and booking storage
- Render Blueprint for deployment

## Project structure

```text
.
├── images/
│   ├── makeup/
│   ├── mehndi/
│   └── tailoring/
├── data/              # Runtime JSON store; not committed
├── about.html
├── admin.html
├── admin.js
├── booking.html
├── contact.html
├── gallery.html
├── index.html
├── makeup.html
├── mehndi.html
├── pricing.html
├── server.js          # Web server and API
├── script.js          # Site behavior, theme, and translations
├── style.css          # Shared responsive styles
├── tailoring.html
└── render.yaml
```

## Run locally

Install Node.js 20 or newer, then run:

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) for the website or [http://localhost:3000/admin.html](http://localhost:3000/admin.html) for the admin dashboard.

Set an admin password before starting the server.

**PowerShell**

```powershell
$env:ADMIN_PASSWORD = "choose-a-strong-password"
npm start
```

**macOS / Linux**

```bash
ADMIN_PASSWORD="choose-a-strong-password" npm start
```

For local development only, the server has a fallback password of `Deepi@2026`. Always set your own password for a public deployment.

## Deploy on Render

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/logeshwaris19/deepi-website)

1. Select the button and sign in to Render.
2. Review the `deepi-beauty-parlour` web service configuration.
3. Enter a strong value for the required `ADMIN_PASSWORD` environment variable.
4. Deploy the Blueprint. Render will show the live `onrender.com` URL when deployment finishes.

## Storage and free-plan notes

The current Render configuration uses a free instance with an ephemeral filesystem. Bookings, price edits, and uploaded gallery photos are stored in a JSON file and may be lost after a restart or redeployment. The free instance can also spin down when idle, which may delay its first response.

Before relying on this site for real customer bookings, move mutable data to persistent storage, such as a managed database and image storage service, or use a plan with a persistent disk.

## License

This project is maintained for Deepi's Beauty Parlour & Tailor.
