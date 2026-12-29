# Deepi's Beauty Parlour & Tailor

A bilingual (English and Tamil) website for makeup, mehndi, and tailoring services. Includes a responsive gallery, editable service prices, appointment requests, and an admin dashboard.

- **Live website:** [deepi-beauty-parlour.onrender.com](https://deepi-beauty-parlour.onrender.com)
- **Admin dashboard:** [Open admin](https://deepi-beauty-parlour.onrender.com/admin.html)

## Features

- English and Tamil language switcher
- Light and dark themes
- Responsive layout for phones, tablets, and desktops
- Separate makeup, mehndi, tailoring, pricing, and gallery pages
- Admin dashboard to edit prices and gallery photos
- Appointment requests saved to the admin inbox and opened in WhatsApp
- Business contact and homepage image settings

## Run locally

### Requirements

- Node.js 20 or newer
- npm

### Start the server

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

## Storage notice

The current Render configuration uses a free instance with an ephemeral filesystem. Bookings, price edits, and uploaded gallery photos are stored in a JSON file and may be lost after a restart or redeployment. The free instance can also spin down when idle, which may delay its first response.

Before using this site for real customer bookings, move mutable data to persistent storage, such as a managed database and image storage service, or use a plan with a persistent disk.

## Project structure

```text
.
├── images/          # Makeup, mehndi, and tailoring photos
├── data/            # Runtime JSON store (not committed)
├── admin.html       # Admin dashboard
├── admin.js         # Admin dashboard behavior
├── server.js        # Website server and API
├── style.css        # Shared responsive styles and themes
├── script.js        # Website behavior and translations
├── render.yaml      # Render Blueprint configuration
└── package.json
```
