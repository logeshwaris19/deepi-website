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

## ⚠️ Storage Information

The current Render free service uses an ephemeral filesystem. Admin updates, uploaded gallery photos, bookings, and price changes are visible while the service is running, but may be lost when it restarts or redeploys. Render persistent disks require a paid web service.

For a production website, use persistent storage such as:

- PostgreSQL or another managed database for bookings and settings.
- Cloud image storage for gallery uploads.
- Persistent disk where supported by the hosting plan.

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
