# 💄 Deepi’s Beauty Parlour & Tailor

A modern, responsive website for **Deepi’s Beauty Parlour & Tailor**, showcasing beauty, fashion, and traditional services.

## 🌸 About the Project

Deepi’s is a bilingual (Tamil and English) business website for makeup, mehndi, and tailoring services. Customers can explore services, view photos, check prices, and request appointments online.

🌐 **Live website:** [deepi-beauty-parlour.onrender.com](https://deepi-beauty-parlour.onrender.com)

🔐 **Admin dashboard:** [Open admin](https://deepi-beauty-parlour.onrender.com/admin.html)

## ✨ Features

- 🏠 Home page with service highlights
- 💄 Makeup services
- 🌿 Mehndi designs and gallery
- 🧵 Tailoring services
- 🖼️ Service-specific photo galleries
- 💰 Editable service prices
- 📅 Appointment requests saved to the admin inbox and sent to WhatsApp
- 📞 Business contact information
- 🌙 Light and dark themes
- 🌐 Tamil and English language support
- 📱 Responsive mobile and desktop layouts
- 🔧 Admin dashboard for photos, prices, bookings, and business settings

## 🛠️ Technologies Used

- HTML5 and CSS3
- Browser JavaScript
- Node.js HTTP server and JSON API
- JSON file for runtime configuration and booking data
- Render Blueprint for deployment

## 📂 Project Structure

```text
Deepi-Beauty-Parlour/
├── images/
│   ├── makeup/
│   ├── mehndi/
│   └── tailoring/
├── data/              # Runtime data; excluded from Git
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
├── script.js          # Site behavior and translations
├── style.css          # Shared responsive styles and themes
├── tailoring.html
├── package.json
└── render.yaml
```

## 🚀 Run Locally

### Requirements

- Node.js 20 or newer

### Start the website

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the website. Open [http://localhost:3000/admin.html](http://localhost:3000/admin.html) for the admin dashboard.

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

For local development only, the server has a fallback password. Always set your own strong `ADMIN_PASSWORD` for a public deployment.

## ☁️ Deploy on Render

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/logeshwaris19/deepi-website)

1. Select **Deploy to Render** and sign in to Render.
2. Review the `deepi-beauty-parlour` service configuration.
3. Set a strong `ADMIN_PASSWORD` when prompted.
4. Deploy the Blueprint and open the `onrender.com` URL Render provides.

## ⚠️ Storage Note

The current Render free service uses an ephemeral filesystem. Bookings, price edits, and uploaded gallery photos may be lost after a restart or redeployment. The free instance may also spin down when idle, delaying its first response.

For real customer bookings, configure persistent storage, such as a managed database and image storage service or a hosting plan with a persistent disk.

## 🎯 Project Objectives

- Create a professional online presence for a beauty and tailoring business.
- Showcase services with relevant photos.
- Make appointment requests easier for customers.
- Provide a responsive experience in Tamil and English.

## 🔮 Future Enhancements

- Persistent database and image storage
- Booking confirmation notifications
- Customer reviews and testimonials
- Online payment integration

## 👩‍💻 Developer

Developed by **Logeshwari S**.

## 📄 License

Created for Deepi’s Beauty Parlour & Tailor. All rights reserved.

---

⭐ If you like this project, consider starring the repository!
