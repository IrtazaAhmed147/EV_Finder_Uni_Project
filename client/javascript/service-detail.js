

const API_BASE_URL = "https://ev-finder-uni-project-bknd.vercel.app/api";

// Get service ID from URL
const params = new URLSearchParams(window.location.search);
console.log(params);

const token = localStorage.getItem("token");
const serviceId = params.get("id");

// DOM elements
const detailsSection = document.querySelector(".details");


function authHeaders() {
  return {
    Authorization: `Bearer ${token}`
  };
}


const getServiceDetails = async () => {
    try {
        if (!serviceId) {
            detailsSection.innerHTML = "<h2>Service ID is missing.</h2>";
            return;
        }

        // API call
        const response = await axios.get(
            `${API_BASE_URL}/services/${serviceId}`,
      {
        headers: authHeaders()
      }
        );

        // Extract service data
        const service = response.data.data;

        if (!service) {
            detailsSection.innerHTML = "<h2>Service not found.</h2>";
            return;
        }

        displayServiceDetails(service);

    } catch (error) {
        console.error("Error fetching service:", error);

        const message =
            error.response?.data?.message ||
            "Unable to load service details.";

        detailsSection.innerHTML = `
            <div class="card">
                <h2>Error</h2>
                <p>${message}</p>
                <a href="customer-home.html" class="btn btn-outline">
                    Back to Services
                </a>
            </div>
        `;
    }
};


// Display service details
const displayServiceDetails = (service) => {

    const provider = service.provider || {};

    const serviceType = service.type || "Service";

    const typeIcons = {
        charging: "⚡",
        repair: "🔧",
        "battery swap": "🔋",
        towing: "🚗",
        tyre: "🛞"
    };

    const icon =
        typeIcons[serviceType.toLowerCase()] || "⚡";

    const isAvailable = service.isAvailable;

    const providerPhone = provider.phone || "Not provided";

    // Location coordinates
    const coordinates = service.location?.coordinates;

    let directionsUrl = "https://www.google.com/maps";

    if (coordinates && coordinates.length === 2) {
        const [longitude, latitude] = coordinates;

        directionsUrl =
            `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
    }

    detailsSection.innerHTML = `
        <section>

            <div class="meta">
                <span class="badge badge-charging">
                    ${icon} ${serviceType}
                </span>

                <span class="badge ${isAvailable ? "badge-success" : "badge-danger"}">
                    ${isAvailable ? "Available" : "Unavailable"}
                </span>
            </div>

            <h2>${service.title || "Untitled Service"}</h2>

            <p class="muted">
                ${service.address || service.location?.address || "Location not provided"}
                · ⭐ ${service.rating || 0}
            </p>

            <div class="block">
                <h3>About</h3>
                <p>
                    ${service.description || "No description available."}
                </p>
            </div>

            <div class="block">
                <h3>Provider</h3>

                <p>${provider.name || "Unknown Provider"}</p>

                <p class="muted" style="margin-bottom:12px">
                    Phone: ${providerPhone}
                </p>

                ${
                    provider.phone
                    ? `<a href="tel:${provider.phone}"
                        class="btn btn-outline btn-sm">
                        📞 Call
                       </a>`
                    : ""
                }
            </div>

            <div class="map-box">
                ${
                    coordinates && coordinates.length === 2
                    ? `<iframe
                        width="100%"
                        height="250"
                        style="border:0;border-radius:12px"
                        loading="lazy"
                        src="https://maps.google.com/maps?q=${coordinates[1]},${coordinates[0]}&z=15&output=embed">
                      </iframe>`
                    : "Location coordinates not available."
                }
            </div>

        </section>

        <aside class="card book-card">

            <h3>Book this service</h3>

            <span class="price">
                Rs ${service.price || 0}
                ${service.priceUnit ? `per ${service.priceUnit}` : ""}
            </span>

            <form id="bookingForm">

                <div class="field">
                    <label class="label" for="msg">
                        Message (optional)
                    </label>

                    <textarea
                        class="input"
                        id="msg"
                        name="message"
                        placeholder="Write your message..."
                    ></textarea>
                </div>

                <button
                    type="submit"
                    class="btn btn-accent btn-block book-btn"
                    ${!isAvailable ? "disabled" : ""}
                >
                    Book Now
                </button>

            </form>

            <a
                href="${directionsUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-outline btn-block"
            >
                Get Directions
            </a>

        </aside>
    `;

    // Booking form
    const bookingForm = document.getElementById("bookingForm");

    bookingForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const message = document.getElementById("msg").value.trim();

        try {
            // Booking API will be connected here
            console.log({
                serviceId,
                message
            });

            alert("Booking API is not connected yet.");

        } catch (error) {
            console.error("Booking error:", error);
            alert("Something went wrong.");
        }
    });
};


// Load service details
getServiceDetails();
