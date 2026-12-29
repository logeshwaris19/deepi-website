# Deepi's Beauty Parlour & Tailor

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm start` in this folder.
3. Open `http://localhost:3000`.
4. Open `/admin.html` to manage gallery photos, prices, business settings and bookings.

Set `ADMIN_PASSWORD` in the environment before starting the server. If it is not set, the local development fallback is `Deepi@2026`.

## Deploy on Render

1. Open [Deploy this project to Render](https://render.com/deploy?repo=https://github.com/logeshwaris19/deepi-website).
2. Sign in to Render and authorize access to this public GitHub repository.
3. Set a strong `ADMIN_PASSWORD` when prompted, then create the Blueprint.
4. Render will provide the permanent `onrender.com` address after deployment.

The free service uses an ephemeral filesystem. The JSON booking/configuration store and uploaded gallery photos can be lost when the service restarts or redeploys. Use a persistent disk or managed database/object storage before relying on this site for real bookings.
