# 💄 Deepi’s Beauty Parlour & Tailor

A modern, elegant, and responsive website for **Deepi’s Beauty Parlour & Tailor**, showcasing beauty, fashion, and traditional services in one place.

## 🌸 About the Project

Deepi’s Beauty Parlour & Tailor is a bilingual (Tamil and English) business website designed to showcase professional makeup, beautiful Mehndi designs, and tailoring services.

Customers can explore services, view photos, check prices, and request appointments online.

🌐 **Live Website:** [Visit Deepi’s Beauty Parlour](https://deepi-beauty-parlour.onrender.com)

🔐 **Admin Dashboard:** [Open Admin Panel](https://deepi-beauty-parlour.onrender.com/admin.html)

## ✨ Features

- 🏠 Attractive home page with service highlights
- 💄 Professional makeup services
- 🌿 Beautiful Mehndi designs and gallery
- 🧵 Tailoring services
- 🖼️ Service-specific photo galleries
- 💰 Editable service prices
- 📅 Online appointment booking
- 📲 Booking management and WhatsApp integration
- 📞 Business contact information
- 🌙 Light and dark themes
- ☀️ Sun mode theme
- 🌐 Tamil and English language support
- 📱 Responsive mobile and desktop layouts
- 🔧 Admin dashboard for managing photos, prices, bookings, and business settings

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- JSON-based data storage
- HTTP Server and REST API
- Render Cloud Hosting
- Git and GitHub

## 📂 Project Structure

```text
Deepi-Beauty-Parlour/
│
├── images/
│   ├── makeup/
│   ├── mehndi/
│   └── tailoring/
│
├── data/
│
├── index.html
├── about.html
├── makeup.html
├── mehndi.html
├── tailoring.html
├── gallery.html
├── pricing.html
├── booking.html
├── contact.html
├── admin.html
│
├── admin.js
├── script.js
├── style.css
├── server.js
├── package.json
├── render.yaml
└── README.md
```

## 🚀 Run the Project Locally

### Requirements

- Node.js 20 or newer
- Visual Studio Code
- Web browser

### Installation

**Step 1:** Clone the repository.

```bash
git clone https://github.com/logeshwaris19/deepi-website.git
```

**Step 2:** Open the project folder.

```bash
cd deepi-website
```

**Step 3:** Start the server.

```bash
npm start
```

**Step 4:** Open the website in your browser.

- Website: http://localhost:3000
- Admin Dashboard: http://localhost:3000/admin.html

### Admin Password Configuration

Set your own admin password before starting the server.

**Windows PowerShell:**

```powershell
$env:ADMIN_PASSWORD = "your-strong-password"
npm start
```

**macOS / Linux:**

```bash
ADMIN_PASSWORD="your-strong-password" npm start
```

Never use a default development password for a public deployment.

## ☁️ Deploy on Render

You can deploy this project directly using Render.

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/logeshwaris19/deepi-website)

### Deployment Steps

1. Open the Deploy to Render link.
2. Sign in to your Render account.
3. Connect and authorize your GitHub repository.
4. Review the service configuration.
5. Set a secure `ADMIN_PASSWORD` environment variable.
6. Create the Blueprint.
7. Wait for deployment to complete.
8. Open your live website using the Render URL.

After auto-deploy is enabled, commits pushed to the connected GitHub branch deploy automatically. You do not need to start each deployment manually.

## Persistent Admin Data

The app can use Supabase for persistent business settings, gallery images, prices, and bookings. When the Supabase environment variables are not set, local development continues to use `data/store.json`.

1. Create a Supabase project.
2. In the Supabase SQL Editor, run:

   ```sql
   create table if not exists public.site_config (
     id text primary key check (id = 'main'),
     data jsonb not null
   );

   create table if not exists public.site_bookings (
     id uuid primary key,
     data jsonb not null,
     created_at timestamptz not null default now()
   );

   alter table public.site_config enable row level security;
   alter table public.site_bookings enable row level security;
   ```

3. In Render, add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` under the service's Environment settings. Use the Supabase project URL and its `service_role` key. Keep the key secret; never commit it to GitHub.
4. Deploy the latest commit. On first startup, the app initializes the Supabase config row from its local store if the table is empty.

Admin changes and bookings are then stored in Supabase and survive Render restarts and deploys. Supabase Free includes 500 MB of database space and can pause projects after a week of inactivity; check the current [Supabase pricing](https://supabase.com/pricing) and usage limits. The existing Render Free filesystem remains temporary for deployments that do not have these Supabase variables configured.

## 🎯 Project Objectives

- Build a professional online presence for a beauty and tailoring business.
- Showcase makeup, Mehndi, and tailoring services.
- Display relevant service images.
- Make appointment requests easier for customers.
- Provide Tamil and English language support.
- Deliver a responsive and user-friendly experience.

## 🔮 Future Enhancements

- Customer registration and login.
- Persistent database integration.
- Online payment gateway.
- Automated booking confirmation.
- Customer reviews and ratings.
- Advanced appointment management.
- Email and WhatsApp notifications.

## 👩‍💻 Developer

**Developed by Logeshwari S**

GitHub: [@logeshwaris19](https://github.com/logeshwaris19)

## 📄 License

This project is developed for **Deepi’s Beauty Parlour & Tailor**.

All rights reserved.

---

⭐ If you like this project, please consider giving it a star on GitHub!
