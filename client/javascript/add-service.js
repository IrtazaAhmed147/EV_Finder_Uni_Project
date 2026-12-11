
const API_BASE_URL = "https://ev-finder-uni-project-bknd.vercel.app/api";

const token = localStorage.getItem("token");
const form = document.querySelector(".form-layout");
const submitBtn = form.querySelector('button[type="submit"]');

const params = new URLSearchParams(window.location.search);
const serviceId = params.get("id");

const typeMap = {
  "Charging": "charging",
  "Repair": "repair",
  "Battery Swap": "battery-swap",
  "Towing": "towing",
  "Puncture / Tyre": "puncture"
};

const reverseTypeMap = Object.fromEntries(
  Object.entries(typeMap).map(([key, value]) => [value, key])
);

if (!token) {
  window.location.href = "login.html";
}

// ----------------------------------
// MESSAGE FUNCTION
// ----------------------------------

function showMessage(message, isError = false) {
  let box = document.getElementById("service-message");

  if (!box) {
    box = document.createElement("p");
    box.id = "service-message";
    box.style.margin = "12px 0";
    form.prepend(box);
  }

  box.textContent = message;
  box.style.color = isError ? "#dc2626" : "#16a34a";
}

function authHeaders() {
  return {
    Authorization: `Bearer ${token}`
  };
}

// ----------------------------------
// MAP INITIALIZATION
// ----------------------------------

// Default location: Karachi
const defaultLat = 24.8607;
const defaultLng = 67.0011;

let selectedLat = defaultLat;
let selectedLng = defaultLng;

const map = L.map("map").setView(
  [defaultLat, defaultLng],
  13
);

// OpenStreetMap tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxZoom: 19
}).addTo(map);

// Add initial marker
let marker = L.marker(
  [defaultLat, defaultLng],
  { draggable: true }
).addTo(map);

marker.bindPopup("Selected Service Location").openPopup();

// ----------------------------------
// UPDATE LATITUDE AND LONGITUDE
// ----------------------------------

function updateLocation(lat, lng) {
  selectedLat = Number(lat);
  selectedLng = Number(lng);

  document.getElementById("lat").value = selectedLat.toFixed(6);
  document.getElementById("lng").value = selectedLng.toFixed(6);

  marker.setLatLng([selectedLat, selectedLng]);

  marker
    .bindPopup("Selected Service Location")
    .openPopup();
}

// ----------------------------------
// CLICK ON MAP TO SELECT LOCATION
// ----------------------------------

map.on("click", function (e) {
  const lat = e.latlng.lat;
  const lng = e.latlng.lng;

  updateLocation(lat, lng);
});

// ----------------------------------
// DRAG MARKER TO SELECT LOCATION
// ----------------------------------

marker.on("dragend", function (e) {
  const position = e.target.getLatLng();

  updateLocation(position.lat, position.lng);
});

// ----------------------------------
// USE CURRENT LOCATION
// ----------------------------------

document
  .getElementById("current-location")
  .addEventListener("click", function () {

    if (!navigator.geolocation) {
      showMessage("Geolocation is not supported by your browser.", true);
      return;
    }

    this.disabled = true;
    this.textContent = "Getting Location...";

    navigator.geolocation.getCurrentPosition(

      function (position) {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        updateLocation(lat, lng);

        map.setView([lat, lng], 16);

        showMessage("Your current location selected successfully.");

        document.getElementById("current-location").disabled = false;
        document.getElementById("current-location").textContent =
          "📍 Use My Current Location";
      },

      function (error) {
        let message = "Unable to get your location.";

        if (error.code === 1) {
          message = "Please allow location permission in your browser.";
        } else if (error.code === 2) {
          message = "Your current location is unavailable.";
        } else if (error.code === 3) {
          message = "Location request timed out.";
        }

        showMessage(message, true);

        document.getElementById("current-location").disabled = false;
        document.getElementById("current-location").textContent =
          "📍 Use My Current Location";
      },

      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  });

// ----------------------------------
// EDIT SERVICE: LOAD EXISTING DATA
// ----------------------------------

if (serviceId) {
  document.querySelector(".topbar h2").textContent = "Edit Service";
  submitBtn.textContent = "Update Service";

  loadService();
}

async function loadService() {
  try {
    const res = await axios.get(
      `${API_BASE_URL}/services/${encodeURIComponent(serviceId)}`,
      {
        headers: authHeaders()
      }
    );

    const service = res.data?.data ?? res.data;

    document.getElementById("title").value = service.title || "";

    document.getElementById("type").value =
      reverseTypeMap[service.type] || "Charging";

    document.getElementById("price").value = service.price ?? "";

    document.getElementById("unit").value = service.priceUnit || "";

    document.getElementById("phone").value = service.phone || "";

    document.getElementById("address").value = service.address || "";

    document.getElementById("desc").value = service.description || "";

    // Get saved coordinates
    const coords = service.location?.coordinates || [
      defaultLng,
      defaultLat
    ];

    const lng = coords[0];
    const lat = coords[1];

    // Update map and marker
    updateLocation(lat, lng);

    map.setView([lat, lng], 16);

  } catch (err) {
    showMessage(
      err.response?.data?.message || "Service details load nahi huin.",
      true
    );
  }
}

// ----------------------------------
// SAVE / UPDATE SERVICE
// ----------------------------------

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const lat = selectedLat;
  const lng = selectedLng;

  const payload = {
    title: document.getElementById("title").value.trim(),

    type: typeMap[document.getElementById("type").value],

    price: Number(document.getElementById("price").value),

    priceUnit: document.getElementById("unit").value.trim(),

    phone: document.getElementById("phone").value.trim(),

    address: document.getElementById("address").value.trim(),

    description: document.getElementById("desc").value.trim(),

    location: {
      type: "Point",
      coordinates: [lng, lat]
    }
  };

  if (
    !payload.title ||
    !payload.type ||
    !payload.address ||
    !payload.phone ||
    !Number.isFinite(payload.price) ||
    payload.price < 0 ||
    !Number.isFinite(lat) ||
    !Number.isFinite(lng) ||
    lat < -90 || lat > 90 ||
    lng < -180 || lng > 180
  ) {
    showMessage("Please complete all required fields and select a valid location.", true);
    return;
  }

  submitBtn.disabled = true;

  const oldText = submitBtn.textContent;

  submitBtn.textContent = serviceId
    ? "Updating..."
    : "Saving...";

  try {

    if (serviceId) {

      await axios.put(
        `${API_BASE_URL}/services/${encodeURIComponent(serviceId)}`,
        payload,
        {
          headers: authHeaders()
        }
      );

      showMessage("Service updated successfully.");

    } else {

      await axios.post(
        `${API_BASE_URL}/services/create`,
        payload,
        {
          headers: authHeaders()
        }
      );

      showMessage("Service created successfully.");
    }

    window.location.href = "provider-dashboard.html";

  } catch (err) {

    showMessage(
      err.response?.data?.message || "Service save nahi hui.",
      true
    );

  } finally {

    submitBtn.disabled = false;
    submitBtn.textContent = oldText;

  }
});

// ----------------------------------
// LOGOUT
// ----------------------------------

document.querySelectorAll(".logout").forEach(link => {

  link.addEventListener("click", () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

  });

});
