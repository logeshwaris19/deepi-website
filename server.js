const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const root = __dirname;
const dataDirectory = path.join(root, "data");
const storeFile = path.join(dataDirectory, "store.json");
const port = Number(process.env.PORT) || 3000;
const adminPassword = process.env.ADMIN_PASSWORD || "Deepi@2026";
const sessions = new Map();

const defaultStore = {
  gallerySchemaVersion: 2,
  whatsappNumber: "917330638310",
  phoneNumbers: ["7330638310", "7418069310"],
  ownerName: "V. Deepika",
  heroImage: "images/makeup/image copy 3.png",
  gallery: {
    makeup: [
      "images/makeup/image copy 3.png",
      "images/makeup/image.png",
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
      "images/mehndi/image copy 6.png"
    ],
    tailoring: [
      "images/tailoring/image.png",
      "images/tailoring/image copy.png",
      "images/tailoring/image copy 2.png",
      "images/tailoring/image copy 3.png",
      "images/tailoring/image copy 4.png",
      "images/tailoring/image copy 5.png",
      "images/tailoring/image copy 6.png"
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
  if ((store.gallerySchemaVersion || 0) < defaultStore.gallerySchemaVersion) {
    const newGalleryPhotos = {
      makeup: ["images/makeup/image copy 6.png"],
      mehndi: ["images/mehndi/image copy 5.png", "images/mehndi/image copy 6.png"],
      tailoring: ["images/tailoring/image copy 5.png", "images/tailoring/image copy 6.png"]
    };
    for (const [category, photos] of Object.entries(newGalleryPhotos)) {
      const currentPhotos = Array.isArray(store.gallery?.[category]) ? store.gallery[category] : [];
      store.gallery[category] = [...new Set([...currentPhotos, ...photos])];
    }
    store.gallerySchemaVersion = defaultStore.gallerySchemaVersion;
    fs.writeFileSync(storeFile, JSON.stringify(store, null, 2));
  }
}

function readStore() {
  return JSON.parse(fs.readFileSync(storeFile, "utf8"));
}

function writeStore(store) {
  fs.writeFileSync(storeFile, JSON.stringify(store, null, 2));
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
      const store = readStore();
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
      if (!/^[0-9]{10}$/.test(String(body.phone).replace(/\D/g, ""))) {
        return sendJson(response, 400, { error: "Enter a valid 10-digit phone number" });
      }
      const store = readStore();
      const booking = {
        id: crypto.randomUUID(),
        name: String(body.name).trim().slice(0, 80),
        phone: String(body.phone).replace(/\D/g, "").slice(-10),
        service: String(body.service).trim().slice(0, 120),
        date: String(body.date).slice(0, 10),
        message: String(body.message || "").trim().slice(0, 500),
        status: "new",
        createdAt: new Date().toISOString()
      };
      store.bookings.unshift(booking);
      writeStore(store);
      return sendJson(response, 201, { booking });
    }

    if (pathname.startsWith("/api/")) {
      if (!authorized(request)) return sendJson(response, 401, { error: "Unauthorized" });
      const store = readStore();

      if (request.method === "GET" && pathname === "/api/bookings") {
        return sendJson(response, 200, { bookings: store.bookings });
      }

      if (request.method === "PATCH" && pathname.startsWith("/api/bookings/")) {
        const id = pathname.split("/").pop();
        const booking = store.bookings.find((item) => item.id === id);
        if (!booking) return sendJson(response, 404, { error: "Booking not found" });
        const body = await readJson(request);
        if (!["new", "confirmed", "completed", "cancelled"].includes(body.status)) {
          return sendJson(response, 400, { error: "Invalid status" });
        }
        booking.status = body.status;
        writeStore(store);
        return sendJson(response, 200, { booking });
      }

      if (request.method === "DELETE" && pathname.startsWith("/api/bookings/")) {
        const id = pathname.split("/").pop();
        store.bookings = store.bookings.filter((item) => item.id !== id);
        writeStore(store);
        return sendJson(response, 200, { success: true });
      }

      if (request.method === "PUT" && pathname === "/api/config") {
        const body = await readJson(request);
        for (const key of ["ownerName", "whatsappNumber", "heroImage"]) {
          if (typeof body[key] === "string") store[key] = body[key].trim();
        }
        if (Array.isArray(body.phoneNumbers)) store.phoneNumbers = body.phoneNumbers.slice(0, 5);
        if (body.gallery && typeof body.gallery === "object") {
          for (const category of ["makeup", "mehndi", "tailoring"]) {
            if (Array.isArray(body.gallery[category])) {
              store.gallery[category] = body.gallery[category].slice(0, 30);
            }
          }
        }
        if (body.prices && typeof body.prices === "object") {
          store.prices = { ...store.prices, ...body.prices };
        }
        writeStore(store);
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

server.listen(port, "0.0.0.0", () => {
  console.log(`Deepi's website running at http://localhost:${port}`);
  if (!process.env.ADMIN_PASSWORD) {
    console.log("Using development admin password: Deepi@2026");
  }
});
