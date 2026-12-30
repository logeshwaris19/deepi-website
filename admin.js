let token = sessionStorage.getItem("deepis-admin-token") || "";
let config = null;

const loginPanel = document.getElementById("loginPanel");
const adminPanel = document.getElementById("adminPanel");

async function api(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            ...(options.headers || {}),
            ...(token ? { Authorization: `Bearer ${token}` } : {})
        }
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Request failed");
    return result;
}

async function loadConfig() {
    config = await api("/api/config");
    document.getElementById("ownerName").value = config.ownerName || "";
    document.getElementById("whatsappNumber").value = config.whatsappNumber || "";
    document.getElementById("phoneOne").value = config.phoneNumbers?.[0] || "";
    document.getElementById("phoneTwo").value = config.phoneNumbers?.[1] || "";
    renderBookingPage();
    renderGalleryAdmin();
    renderPrices();
}

async function showAdmin() {
    loginPanel.hidden = true;
    adminPanel.hidden = false;
    await loadConfig();
    await loadBookings();
}

document.getElementById("loginForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const passwordInput = document.getElementById("password");
    const error = document.getElementById("loginError");
    try {
        const result = await api("/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ password: passwordInput.value })
        });
        token = result.token;
        sessionStorage.setItem("deepis-admin-token", token);
        await showAdmin();
    } catch (requestError) {
        error.textContent = requestError.message;
        error.hidden = false;
    }
});

document.getElementById("logoutButton").addEventListener("click", () => {
    token = "";
    sessionStorage.removeItem("deepis-admin-token");
    adminPanel.hidden = true;
    loginPanel.hidden = false;
    document.getElementById("password").value = "";
});

document.querySelectorAll(".tab-button").forEach((button) => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".tab-button").forEach((item) => item.classList.remove("active"));
        document.querySelectorAll(".admin-tab").forEach((tab) => tab.classList.remove("active"));
        button.classList.add("active");
        document.getElementById(button.dataset.tab).classList.add("active");
    });
});

async function loadBookings() {
    const body = document.getElementById("bookingsBody");
    body.innerHTML = '<tr><td colspan="7">Loading...</td></tr>';
    try {
        const result = await api("/api/bookings");
        if (!result.bookings.length) {
            body.innerHTML = '<tr><td colspan="7">No bookings yet.</td></tr>';
            return;
        }
        body.innerHTML = result.bookings.map((booking) => `
            <tr>
                <td>${escapeHtml(booking.date)}<br><small>${escapeHtml(formatTime(booking.createdAt))}</small></td>
                <td>${escapeHtml(booking.name)}</td>
                <td><a href="tel:+91${escapeHtml(booking.phone)}">${escapeHtml(booking.phone)}</a></td>
                <td>${escapeHtml(booking.service)}</td>
                <td>${escapeHtml(booking.address || booking.message || "-")}</td>
                <td>
                    <select class="booking-status" data-booking-id="${booking.id}">
                        ${["new", "confirmed", "completed", "cancelled"].map((status) =>
                            `<option value="${status}" ${booking.status === status ? "selected" : ""}>${status}</option>`
                        ).join("")}
                    </select>
                </td>
                <td><button class="delete-booking" type="button" data-booking-id="${booking.id}">Delete</button></td>
            </tr>
        `).join("");
        bindBookingActions();
    } catch (error) {
        body.innerHTML = `<tr><td colspan="7">${escapeHtml(error.message)}</td></tr>`;
    }
}

function bindBookingActions() {
    document.querySelectorAll(".booking-status").forEach((select) => {
        select.addEventListener("change", async () => {
            try {
                await api(`/api/bookings/${select.dataset.bookingId}`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ status: select.value })
                });
            } catch (error) {
                alert(error.message);
                await loadBookings();
            }
        });
    });
    document.querySelectorAll(".delete-booking").forEach((button) => {
        button.addEventListener("click", async () => {
            if (!confirm("Delete this booking?")) return;
            try {
                await api(`/api/bookings/${button.dataset.bookingId}`, { method: "DELETE" });
                await loadBookings();
            } catch (error) {
                alert(error.message);
            }
        });
    });
}

function escapeHtml(value) {
    const element = document.createElement("div");
    element.textContent = String(value);
    return element.innerHTML;
}

function formatTime(value) {
    return new Date(value).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short"
    });
}

document.getElementById("refreshBookings").addEventListener("click", loadBookings);

function renderGalleryAdmin() {
    for (const category of ["makeup", "mehndi", "tailoring"]) {
        const container = document.querySelector(`[data-photo-category="${category}"]`);
        container.innerHTML = "";
        (config.gallery[category] || []).forEach((src, index) => {
            const item = document.createElement("div");
            item.className = "photo-item";
            item.dataset.category = category;
            item.dataset.index = String(index);
            item.innerHTML = `<img src="${src}" alt="${category} photo"><button type="button" class="photo-delete" aria-label="Delete photo">Delete</button>`;
            item.querySelector("button").addEventListener("click", () => {
                config.gallery[category].splice(index, 1);
                renderGalleryAdmin();
            });
            container.append(item);
        });
    }
}

document.querySelectorAll("[data-upload-category]").forEach((input) => {
    input.addEventListener("change", async () => {
        const file = input.files[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) {
            alert("Please select an image file.");
            return;
        }
        if (file.size > 8 * 1024 * 1024) {
            alert("Choose an image smaller than 8 MB.");
            input.value = "";
            return;
        }
        try {
            const category = input.dataset.uploadCategory;
            const dataUrl = await readFile(file);
            config.gallery[category].push(dataUrl);
            renderGalleryAdmin();
            input.value = "";
        } catch (error) {
            alert(error.message || "Unable to process this image.");
        }
    });
});

function readFile(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const image = new Image();
            image.onload = () => {
                if (image.width * image.height > 40000000) {
                    reject(new Error("This image has too many pixels to upload."));
                    return;
                }
                const scale = Math.min(1, 1280 / Math.max(image.width, image.height));
                const canvas = document.createElement("canvas");
                canvas.width = Math.max(1, Math.round(image.width * scale));
                canvas.height = Math.max(1, Math.round(image.height * scale));
                const context = canvas.getContext("2d");
                if (!context) {
                    reject(new Error("Unable to process this image in your browser."));
                    return;
                }
                context.drawImage(image, 0, 0, canvas.width, canvas.height);
                resolve(canvas.toDataURL("image/jpeg", 0.78));
            };
            image.onerror = () => reject(new Error("This image could not be opened."));
            image.src = reader.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

document.getElementById("saveGallery").addEventListener("click", async () => {
    try {
        await api("/api/config", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ gallery: config.gallery })
        });
        alert("Gallery saved.");
    } catch (error) {
        alert(error.message);
    }
});

const priceLabels = {
    bridalMakeup: "Bridal Makeup",
    partyMakeup: "Party Makeup",
    facialThreading: "Facial & Threading",
    hairStyling: "Hair Styling",
    bridalMehndi: "Bridal Mehndi",
    traditionalMehndi: "Traditional Mehndi",
    arabicMehndi: "Arabic Mehndi",
    blouseStitching: "Blouse Stitching",
    frockStitching: "Frock Stitching"
};

function renderPrices() {
    const container = document.getElementById("priceInputs");
    container.innerHTML = Object.entries(priceLabels).map(([key, label]) => `
        <div>
            <label for="price-${key}">${label}</label>
            <input id="price-${key}" type="text" data-price-key="${key}" value="${escapeHtml(config.prices[key] || "")}">
        </div>
    `).join("");
}

const bookingPageFieldKeys = [
    "bookingTitle", "bookingText", "fullName", "phoneNumber", "selectService",
    "chooseService", "appointmentDate", "address", "addressPlaceholder", "sendWhatsapp"
];

function renderBookingPage() {
    const bookingPage = config.bookingPage || {};
    for (const language of ["en", "ta"]) {
        for (const key of bookingPageFieldKeys) {
            const input = document.getElementById(`${key}${language === "en" ? "En" : "Ta"}`);
            if (input) input.value = bookingPage[language]?.[key] || "";
        }
    }
}

document.getElementById("saveBookingPage").addEventListener("click", async () => {
    const bookingPage = { en: {}, ta: {} };
    for (const language of ["en", "ta"]) {
        for (const key of bookingPageFieldKeys) {
            const input = document.getElementById(`${key}${language === "en" ? "En" : "Ta"}`);
            bookingPage[language][key] = input?.value.trim() || "";
        }
    }
    try {
        await api("/api/config", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ bookingPage })
        });
        config.bookingPage = bookingPage;
        alert("Booking page saved.");
    } catch (error) {
        alert(error.message);
    }
});

document.getElementById("savePrices").addEventListener("click", async () => {
    const prices = {};
    document.querySelectorAll("[data-price-key]").forEach((input) => {
        prices[input.dataset.priceKey] = input.value.trim();
    });
    try {
        await api("/api/config", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prices })
        });
        config.prices = { ...config.prices, ...prices };
        alert("Prices saved.");
    } catch (error) {
        alert(error.message);
    }
});

document.getElementById("heroUpload").addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
        alert("Choose an image smaller than 8 MB.");
        event.target.value = "";
        return;
    }
    try {
        config.heroImage = await readFile(file);
    } catch (error) {
        alert(error.message || "Unable to process this image.");
        event.target.value = "";
    }
});

document.getElementById("saveSettings").addEventListener("click", async () => {
    const phoneNumbers = [
        document.getElementById("phoneOne").value.replace(/\D/g, ""),
        document.getElementById("phoneTwo").value.replace(/\D/g, "")
    ].filter(Boolean);
    try {
        await api("/api/config", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                ownerName: document.getElementById("ownerName").value,
                whatsappNumber: document.getElementById("whatsappNumber").value.replace(/\D/g, ""),
                phoneNumbers,
                heroImage: config.heroImage
            })
        });
        config.ownerName = document.getElementById("ownerName").value;
        config.whatsappNumber = document.getElementById("whatsappNumber").value.replace(/\D/g, "");
        config.phoneNumbers = phoneNumbers;
        alert("Settings saved.");
    } catch (error) {
        alert(error.message);
    }
});

if (token) showAdmin().catch(() => {
    token = "";
    sessionStorage.removeItem("deepis-admin-token");
});
