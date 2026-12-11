
const API_BASE_URL = "https://ev-finder-uni-project-bknd.vercel.app/api";
// const API_BASE_URL = "http://localhost:3200/api";

const form = document.querySelector(".auth-form form");
const submitBtn = form.querySelector('button[type="submit"]');

// Show message
function showMessage(text, type = "error") {
  let box = document.getElementById("form-message");

  if (!box) {
    box = document.createElement("p");
    box.id = "form-message";
    box.style.margin = "12px 0";
    box.style.fontSize = "14px";
    form.insertBefore(box, submitBtn);
  }

  box.textContent = text;
  box.style.color = type === "error" ? "#dc2626" : "#16a34a";
}

// Get user's current location
function getLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported by this browser."));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => {
        reject(error);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = {
    role: form.querySelector('input[name="role"]:checked').value,
    fullname: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    password: document.getElementById("password").value,
  };

  // Basic validation
  if (!payload.fullname || !payload.email || !payload.password || !payload.phone) {
    return showMessage("Please fill all required fields.");
  }

  if (payload.password.length < 8) {
    return showMessage("Password must be at least 8 characters long.");
  }

  submitBtn.disabled = true;
  const originalText = submitBtn.textContent;

  try {
    submitBtn.textContent = "Getting location...";

    // Get user's location
    const location = await getLocation();

    // GeoJSON format
    payload.location = {
      type: "Point",
      coordinates: [location.lng, location.lat],
    };

    submitBtn.textContent = "Creating account...";

    // Send data to backend
    const res = await axios.post(
      `${API_BASE_URL}/auth/signup`,
      payload
    );

    const body = res.data?.data ?? res.data;

    const { token, ...user } = body;

    if (token) {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
    }

    showMessage("Registered successfully! Redirecting...", "success");

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1200);

  } catch (err) {
    if (err.code === 1) {
      showMessage("Location permission denied. Please allow location access.");
    } else if (err.code === 2) {
      showMessage("Your location is unavailable. Please try again.");
    } else if (err.code === 3) {
      showMessage("Location request timed out. Please try again.");
    } else {
      const msg =
        err.response?.data?.message ||
        "Server se connect nahi ho paya. Baad mein try karein.";

      showMessage(msg);
    }

  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  }
});
