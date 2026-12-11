
const API_BASE_URL = "https://ev-finder-uni-project-bknd.vercel.app/api";

const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user") || "null");

const serviceList = document.querySelector(".list");
const radiusSelect = document.getElementById("radius");
const chips = document.querySelectorAll(".chip");

let selectedType = "";
let map;
let serviceMarkers = [];

// 1. Check login
if (!token || !user) {
  window.location.href = "login.html";
} else {
  // 2. Get user's saved location
  const locations = user.location;
  const profileName = document.getElementById("profileName");
  profileName.textContent = `${user.fullname}`;
  if (
    !locations ||
    !locations.coordinates ||
    locations.coordinates.length !== 2
  ) {
    serviceList.innerHTML = "<p>Your location is not available.</p>";
  } else {
    const [lng, lat] = locations.coordinates;

    console.log("User location:", { lat, lng });

    // Initialize map
    initializeMap(lat, lng);

    // Load services using selected radius
    fetchNearbyServices(lat, lng, Number(radiusSelect.value));
  }
}

// 3. Initialize Leaflet map
function initializeMap(lat, lng) {
  map = L.map("map").setView([lat, lng], 13);

  // OpenStreetMap
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; OpenStreetMap contributors',
  }).addTo(map);

  // Customer location (blue circle)
  L.circleMarker([lat, lng], {
    radius: 9,
    color: "#2563EB",
    fillColor: "#3B82F6",
    fillOpacity: 1,
  })
    .addTo(map)
    .bindPopup("Your Location");

  // Radius circle
  L.circle([lat, lng], {
    radius: Number(radiusSelect.value) * 1000,
    color: "#0F766E",
    fillColor: "#0F766E",
    fillOpacity: 0.08,
  }).addTo(map);
}

// 4. Fetch nearby services
async function fetchNearbyServices(lat, lng, radius, type = "") {
  try {
    serviceList.innerHTML = "<p>Loading nearby services...</p>";

    const response = await axios.get(
      `${API_BASE_URL}/services/nearby`,
      {
        params: {
          lat,
          lng,
          radius,
          type: type || undefined,
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const services = response.data.data;

    // Display cards
    displayServices(services);

    // Display map markers
    showServiceMarkers(services);

    // Update radius circle
    updateRadiusCircle(lat, lng, radius);

  } catch (error) {
    console.log(error);

    serviceList.innerHTML = `
      <p class="error">
        ${error.response?.data?.message || "Failed to load nearby services."}
      </p>
    `;

    // Remove old markers on API error
    removeServiceMarkers();
  }
}

// 5. Display services in cards
function displayServices(services) {
  if (!services || services.length === 0) {
    serviceList.innerHTML = "<p>No services found nearby.</p>";
    return;
  }

  serviceList.innerHTML = `
    <p class="muted">${services.length} services found</p>

    ${services.map(service => `
      <article class="card service-card">
        <div class="top">
          <span class="badge badge-muted">
            ${service.type}
          </span>
        </div>

        <h3>${service.title}</h3>

        <p class="addr">
          ${service.address || "Location available"}
        </p>

        <div class="bottom">
          <span class="price">
            Rs ${service.price} ${service.priceUnit || ""}
          </span>

          <a href="service-details.html?id=${service._id}"
             class="btn btn-outline btn-sm">
            Details
          </a>
        </div>
      </article>
    `).join("")}
  `;
}

// 6. Display service markers on map
function showServiceMarkers(services) {
  // Remove old service markers
  removeServiceMarkers();

  services.forEach(service => {
    if (
      !service.location ||
      !service.location.coordinates ||
      service.location.coordinates.length !== 2
    ) {
      return;
    }

    const [lng, lat] = service.location.coordinates;

    // Red marker
    const marker = L.marker([lat, lng]).addTo(map);

    // Popup content
    marker.bindPopup(`
      <div>
        <h3>${service.title}</h3>

        <p>
          <strong>Type:</strong> ${service.type}
        </p>

        <p>
          <strong>Price:</strong>
          Rs ${service.price} ${service.priceUnit || ""}
        </p>

        <p>
          ${service.address || "Location available"}
        </p>

        <a href="service-details.html?id=${service._id}">
          View Details
        </a>
      </div>
    `);

    serviceMarkers.push(marker);
  });
}

// 7. Remove old service markers
function removeServiceMarkers() {
  serviceMarkers.forEach(marker => {
    map.removeLayer(marker);
  });

  serviceMarkers = [];
}

// 8. Update radius circle on map
function updateRadiusCircle(lat, lng, radius) {
  // Remove previous radius circle
  if (window.radiusCircle) {
    map.removeLayer(window.radiusCircle);
  }

  window.radiusCircle = L.circle([lat, lng], {
    radius: radius * 1000,
    color: "#0F766E",
    fillColor: "#0F766E",
    fillOpacity: 0.08,
  }).addTo(map);
}

// 9. Filter chips
chips.forEach(chip => {
  chip.addEventListener("click", () => {

    // Remove active class
    chips.forEach(btn => btn.classList.remove("active"));

    // Add active class to clicked chip
    chip.classList.add("active");

    // Selected type
    selectedType = chip.dataset.type;

    const [lng, lat] = user.location.coordinates;
    const radius = Number(radiusSelect.value);

    fetchNearbyServices(lat, lng, radius, selectedType);
  });
});

// 10. Radius change
radiusSelect.addEventListener("change", () => {
  const [lng, lat] = user.location.coordinates;

  const radius = Number(radiusSelect.value);

  // Keep selected type
  fetchNearbyServices(lat, lng, radius, selectedType);
});
