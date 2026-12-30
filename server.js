const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const root = __dirname;
const dataDirectory = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(root, "data");
const storeFile = path.join(dataDirectory, "store.json");
const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/+$/, "");
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const useSupabase = Boolean(supabaseUrl && supabaseServiceRoleKey);
if (Boolean(supabaseUrl) !== Boolean(supabaseServiceRoleKey)) {
  throw new Error("Set both SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to enable Supabase storage");
}
const port = Number(process.env.PORT) || 3000;
const adminPassword = process.env.ADMIN_PASSWORD || "Deepi@2026";
const sessions = new Map();
const allowedServices = new Set([
  "Bridal Makeup", "Party Makeup", "Facial & Threading", "Hair Styling",
  "Bridal Mehndi", "Traditional Mehndi", "Blouse Stitching", "Frock Stitching",
  "மணப்பெண் மேக்கப்", "பார்ட்டி மேக்கப்", "ஃபேஷியல் & த்ரெடிங்", "ஹேர் ஸ்டைல்",
  "மணப்பெண் மெஹந்தி", "பாரம்பரிய மெஹந்தி", "பிளவுஸ் தையல்", "ஃப்ராக் தையல்"
]);

const defaultStore = {
  gallerySchemaVersion: 3,
  whatsappNumber: "917339639310",
  phoneNumbers: ["7339639310", "7418069310"],
  ownerName: "V. Deepika",
  heroImage: "images/makeup/image copy 3.png",
  bookingPage: {
    en: {
      bookingTitle: "Book Your Appointment",
      bookingText: "We are happy to serve you",
      fullName: "Full Name",
      phoneNumber: "Phone Number",
      selectService: "Select Service",
      chooseService: "Choose a service",
      appointmentDate: "Appointment Date",
      address: "Address",
      addressPlaceholder: "Enter your full address",
      sendWhatsapp: "Send Booking on WhatsApp"
    },
    ta: {
      bookingTitle: "அப்பாயிண்ட்மென்ட் பதிவு",
      bookingText: "உங்களுக்கு சேவை செய்ய நாங்கள் மகிழ்கிறோம்",
      fullName: "பெயர்",
      phoneNumber: "தொலைபேசி எண்",
      selectService: "சேவையை தேர்வு செய்யவும்",
      chooseService: "சேவையை தேர்வு செய்யவும்",
      appointmentDate: "அப்பாயிண்ட்மென்ட் தேதி",
      address: "முகவரி",
      addressPlaceholder: "உங்கள் முழு முகவரியை இங்கே எழுதுங்கள்",
      sendWhatsapp: "வாட்ஸ்அப்பில் முன்பதிவு அனுப்பு"
    }
  },
  gallery: {
    makeup: [
      "images/makeup/image copy 3.png",
      
      "images/makeup/image copy 2.png",
      "images/makeup/image copy.png",
      "images/makeup/image copy 4.png",
      "images/makeup/image copy 5.png",
      "images/makeup/image copy 6.png"
    ],
    mehndi: [
      "images/mehndi/image.png",
      "images/mehndi/image copy.png",
      "images/mehndi/image copy 2.png",
      "images/mehndi/image copy 3.png",
      "images/mehndi/image copy 4.png",
      "images/mehndi/image copy 5.png",
      
    ],
    tailoring: [
      "images/tailoring/image.png",
      "images/tailoring/image copy.png",
      "images/tailoring/image copy 2.png",
      "images/tailoring/image copy 3.png",
      "images/tailoring/image copy 4.png",
      "images/tailoring/image copy 5.png",
      
    ]
  },
  prices: {
    bridalMakeup: "On request",
    partyMakeup: "On request",
    facialThreading: "On request",
    hairStyling: "On request",
    bridalMehndi: "On request",
    traditionalMehndi: "On request",
    arabicMehndi: "On request",
    blouseStitching: "On request",
    frockStitching: "On request"
  },
  bookings: []
};

fs.mkdirSync(dataDirectory, { recursive: true });
if (!fs.existsSync(storeFile)) {
  fs.writeFileSync(storeFile, JSON.stringify(defaultStore, null, 2));
} else {
  const store = JSON.parse(fs.readFileSync(storeFile, "utf8"));
  let contactDetailsChanged = false;
  if (store.whatsappNumber === "917330638310") {
    store.whatsappNumber = defaultStore.whatsappNumber;
    contactDetailsChanged = true;
  }
  if (Array.isArray(store.phoneNumbers)) {
    const updatedPhoneNumbers = store.phoneNumbers.map((phone) =>
      phone === "7330638310" ? "7339639310" : phone
    );
    if (updatedPhoneNumbers.some((phone, index) => phone !== store.phoneNumbers[index])) {
      store.phoneNumbers = updatedPhoneNumbers;
      contactDetailsChanged = true;
    }
  }
  if ((store.gallerySchemaVersion || 0) < defaultStore.gallerySchemaVersion) {
    const newGalleryPhotos = {
      makeup: ["images/makeup/image copy 6.png"],
      mehndi: ["images/mehndi/image copy 5.png", ],
      tailoring: ["images/tailoring/image copy 5.png", ]
    };
    for (const [category, photos] of Object.entries(newGalleryPhotos)) {
      const currentPhotos = Array.isArray(store.gallery?.[category]) ? store.gallery[category] : [];
      store.gallery[category] = [...new Set([...currentPhotos, ...photos])];
    }
    store.gallery.makeup = store.gallery.makeup.filter((image) => image !== "images/makeup/image.png");     store.gallery.mehndi = store.gallery.mehndi.filter((image) => image !== "images/mehndi/image copy 6.png");     store.gallery.tailoring = store.gallery.tailoring.filter((image) => image !== "images/tailoring/image copy 6.png");     store.gallerySchemaVersion = defaultStore.gallerySchemaVersion;
    fs.writeFileSync(storeFile, JSON.stringify(store, null, 2));
  } else if (contactDetailsChanged) {
    fs.writeFileSync(storeFile, JSON.stringify(store, null, 2));
  }
}

function readLocalStore() {
  return JSON.parse(fs.readFileSync(storeFile, "utf8"));
}

function writeLocalStore(store) {
  fs.writeFileSync(storeFile, JSON.stringify(store, null, 2));
}

async function supabaseRequest(resource, options = {}) {
  const response = await fetch(`${supabaseUrl}/rest/v1/${resource}`, {
    ...options,
    headers: {
      apikey: supabaseServiceRoleKey,
      Authorization: `Bearer ${supabaseServiceRoleKey}`,
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Supabase request failed (${response.status}): ${detail}`);
  }
  if (response.status === 204) return null;
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

async function initializeSupabaseStore() {
  if (!useSupabase) return;
  const rows = await supabaseRequest("site_config?select=data&id=eq.main");
  if (rows.length) return;

  const localStore = readLocalStore();
  const { bookings, ...config } = localStore;
  await supabaseRequest("site_config?on_conflict=id", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({ id: "main", data: config })
  });
  if (bookings.length) {
    await supabaseRequest("site_bookings", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify(bookings.map((booking) => ({
        id: booking.id,
        data: booking,
        created_at: booking.createdAt
      })))
    });
  }
}

async function readConfig() {
  let store;
  if (!useSupabase) {
    store = readLocalStore();
  } else {
    const rows = await supabaseRequest("site_config?select=data&id=eq.main");
    if (!rows.length) throw new Error("Supabase site_config row is missing");
    store = rows[0].data;
  }
  return {
    ...defaultStore,
    ...store,
    bookingPage: {
      en: { ...defaultStore.bookingPage.en, ...(store.bookingPage?.en || {}) },
      ta: { ...defaultStore.bookingPage.ta, ...(store.bookingPage?.ta || {}) }
    }
  };
}

async function writeConfig(config) {
  if (!useSupabase) {
    writeLocalStore({ ...readLocalStore(), ...config });
    return;
  }
  const { bookings, ...data } = config;
  await supabaseRequest("site_config?on_conflict=id", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({ id: "main", data })
  });
}

async function listBookings() {
  if (!useSupabase) return readLocalStore().bookings;
  const rows = await supabaseRequest("site_bookings?select=data&order=created_at.desc");
  return rows.map((row) => row.data);
}

async function createBooking(booking) {
  if (!useSupabase) {
    const store = readLocalStore();
    store.bookings.unshift(booking);
    writeLocalStore(store);
    return;
  }
  await supabaseRequest("site_bookings", {
    method: "POST",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({ id: booking.id, data: booking, created_at: booking.createdAt })
  });
}

async function updateBookingStatus(id, status) {
  if (!useSupabase) {
    const store = readLocalStore();
    const booking = store.bookings.find((item) => item.id === id);
    if (!booking) return null;
    booking.status = status;
    writeLocalStore(store);
    return booking;
  }
  const rows = await supabaseRequest(`site_bookings?select=data&id=eq.${encodeURIComponent(id)}`);
  if (!rows.length) return null;
  const booking = { ...rows[0].data, status };
  await supabaseRequest(`site_bookings?id=eq.${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({ data: booking })
  });
  return booking;
}

async function deleteBooking(id) {
  if (!useSupabase) {
    const store = readLocalStore();
    store.bookings = store.bookings.filter((item) => item.id !== id);
    writeLocalStore(store);
    return;
  }
  await supabaseRequest(`site_bookings?id=eq.${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: { Prefer: "return=minimal" }
  });
}

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  response.end(JSON.stringify(body));
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 12 * 1024 * 1024) {
        reject(new Error("Request is too large"));
        request.destroy();
      }
    });
    request.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
  });
}

function authorized(request) {
  const token = request.headers.authorization?.replace("Bearer ", "");
  return Boolean(token && sessions.has(token));
}

function contentType(fileName) {
  const types = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".svg": "image/svg+xml"
  };
  return types[path.extname(fileName).toLowerCase()] || "application/octet-stream";
}

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);
  const pathname = decodeURIComponent(url.pathname);

  try {
    if (request.method === "POST" && pathname === "/api/login") {
      const body = await readJson(request);
      if (body.password !== adminPassword) return sendJson(response, 401, { error: "Invalid password" });
      const token = crypto.randomBytes(32).toString("hex");
      sessions.set(token, Date.now());
      return sendJson(response, 200, { token });
    }

    if (request.method === "GET" && pathname === "/api/config") {
      const store = await readConfig();
      return sendJson(response, 200, {
        whatsappNumber: store.whatsappNumber,
        phoneNumbers: store.phoneNumbers,
        ownerName: store.ownerName,
        heroImage: store.heroImage,
        gallery: store.gallery,
        prices: store.prices
      });
    }

    if (request.method === "POST" && pathname === "/api/bookings") {
      const body = await readJson(request);
      if (!body.name || !body.phone || !body.service || !body.date) {
        return sendJson(response, 400, { error: "Name, phone, service and date are required" });
      }
      const name = String(body.name).trim();
      const service = String(body.service).trim();
      const date = String(body.date);
      if (!name || name.length > 80) {
        return sendJson(response, 400, { error: "Name must be between 1 and 80 characters" });
      }
      if (!/^[0-9]{10}$/.test(String(body.phone).replace(/\D/g, ""))) {
        return sendJson(response, 400, { error: "Enter a valid 10-digit phone number" });
      }
      if (!allowedServices.has(service)) {
        return sendJson(response, 400, { error: "Choose a valid service" });
      }
      const parsedDate = new Date(`${date}T00:00:00.000Z`);
      const indiaToday = new Date(Date.now() + 330 * 60 * 1000).toISOString().slice(0, 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(parsedDate.getTime()) ||
          parsedDate.toISOString().slice(0, 10) !== date || date < indiaToday) {
        return sendJson(response, 400, { error: "Choose a valid future appointment date" });
      }
      const booking = {
        id: crypto.randomUUID(),
        name,
        phone: String(body.phone).replace(/\D/g, "").slice(-10),
        service,
        date,
        address: String(body.address || body.message || "").trim().slice(0, 500),
        status: "new",
        createdAt: new Date().toISOString()
      };
      await createBooking(booking);
      return sendJson(response, 201, { booking });
    }

    if (pathname.startsWith("/api/")) {
      if (!authorized(request)) return sendJson(response, 401, { error: "Unauthorized" });

      if (request.method === "GET" && pathname === "/api/bookings") {
        return sendJson(response, 200, { bookings: await listBookings() });
      }

      if (request.method === "PATCH" && pathname.startsWith("/api/bookings/")) {
        const id = pathname.split("/").pop();
        const body = await readJson(request);
        if (!["new", "confirmed", "completed", "cancelled"].includes(body.status)) {
          return sendJson(response, 400, { error: "Invalid status" });
        }
        const booking = await updateBookingStatus(id, body.status);
        if (!booking) return sendJson(response, 404, { error: "Booking not found" });
        return sendJson(response, 200, { booking });
      }

      if (request.method === "DELETE" && pathname.startsWith("/api/bookings/")) {
        const id = pathname.split("/").pop();
        await deleteBooking(id);
        return sendJson(response, 200, { success: true });
      }

      if (request.method === "PUT" && pathname === "/api/config") {
        const body = await readJson(request);
        const store = await readConfig();
        if (typeof body.ownerName === "string") {
          const ownerName = body.ownerName.trim();
          if (!ownerName || ownerName.length > 80) {
            return sendJson(response, 400, { error: "Owner name must be between 1 and 80 characters" });
          }
          store.ownerName = ownerName;
        }
        if (typeof body.whatsappNumber === "string") {
          const whatsappNumber = body.whatsappNumber.replace(/\D/g, "");
          if (whatsappNumber.length < 10 || whatsappNumber.length > 15) {
            return sendJson(response, 400, { error: "Enter a valid WhatsApp number with country code" });
          }
          store.whatsappNumber = whatsappNumber;
        }
        if (typeof body.heroImage === "string") {
          if (body.heroImage.length > 3 * 1024 * 1024) {
            return sendJson(response, 400, { error: "Homepage image is too large" });
          }
          store.heroImage = body.heroImage;
        }
        if (body.bookingPage && typeof body.bookingPage === "object") {
          store.bookingPage = store.bookingPage || { en: {}, ta: {} };
          for (const language of ["en", "ta"]) {
            if (!body.bookingPage[language] || typeof body.bookingPage[language] !== "object") continue;
            store.bookingPage[language] = store.bookingPage[language] || {};
            for (const [key, value] of Object.entries(body.bookingPage[language])) {
              const maxLength = key === "addressPlaceholder" ? 300 : 160;
              if (typeof value !== "string" || value.trim().length > maxLength) {
                return sendJson(response, 400, { error: `Booking page text must be ${maxLength} characters or fewer` });
              }
              store.bookingPage[language][key] = value.trim();
            }
          }
        }
        if (Array.isArray(body.phoneNumbers)) {
          const phoneNumbers = body.phoneNumbers.slice(0, 5).map((phone) => String(phone).replace(/\D/g, ""));
          if (phoneNumbers.some((phone) => phone.length < 10 || phone.length > 15)) {
            return sendJson(response, 400, { error: "Enter valid business phone numbers" });
          }
          store.phoneNumbers = phoneNumbers;
        }
        if (body.gallery && typeof body.gallery === "object") {
          for (const category of ["makeup", "mehndi", "tailoring"]) {
            if (Array.isArray(body.gallery[category])) {
              const images = body.gallery[category].slice(0, 30);
              if (images.some((image) => typeof image !== "string" || image.length > 2 * 1024 * 1024)) {
                return sendJson(response, 400, { error: "Gallery contains an invalid or oversized image" });
              }
              store.gallery[category] = images;
            }
          }
        }
        if (body.prices && typeof body.prices === "object") {
          for (const key of Object.keys(store.prices)) {
            if (typeof body.prices[key] === "string") {
              const price = body.prices[key].trim();
              if (price.length > 80) return sendJson(response, 400, { error: "Each price must be 80 characters or fewer" });
              store.prices[key] = price;
            }
          }
        }
        await writeConfig(store);
        return sendJson(response, 200, { success: true });
      }
    }

    let filePath;
    if (pathname === "/" || pathname === "/index.html") filePath = path.join(root, "index.html");
    else filePath = path.join(root, pathname.replace(/^\/+/, ""));
    const resolved = path.resolve(filePath);
    if (!resolved.startsWith(path.resolve(root) + path.sep) && resolved !== path.join(root, "index.html")) {
      return sendJson(response, 403, { error: "Forbidden" });
    }
    fs.stat(resolved, (error, stats) => {
      if (error || !stats.isFile()) {
        response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        return response.end("Page not found");
      }
      response.writeHead(200, { "Content-Type": contentType(resolved), "Cache-Control": "no-cache" });
      fs.createReadStream(resolved).pipe(response);
    });
  } catch (error) {
    sendJson(response, 500, { error: error.message || "Server error" });
  }
});

async function startServer() {
  await initializeSupabaseStore();
  server.listen(port, "0.0.0.0", () => {
    console.log(`Deepi's website running at http://localhost:${port}`);
    if (!process.env.ADMIN_PASSWORD) {
      console.log("Using development admin password: Deepi@2026");
    }
    if (useSupabase) console.log("Persistent Supabase storage is enabled.");
  });
}

startServer().catch((error) => {
  console.error("Unable to initialize persistent storage:", error);
  process.exitCode = 1;
});
