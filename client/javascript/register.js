// js/register.js
// Backend ka base URL aur route yahan change karein
const API_BASE_URL = "https://ev-finder-uni-project-bknd.vercel.app/api";

const form = document.querySelector(".auth-form form");
const submitBtn = form.querySelector('button[type="submit"]');

// Error/success message dikhane ke liye helper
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

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // User se data lo (field names backend ke hisaab se: fullname, email, password, role, phone)
  const payload = {
    role: form.querySelector('input[name="role"]:checked').value,
    fullname: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    password: document.getElementById("password").value,
  };

  // Frontend validation (backend jaisi hi: password min 8)
  if (!payload.fullname || !payload.email || !payload.password) {
    return showMessage("Please fill all required fields.");
  }
  if (payload.password.length < 8) {
    return showMessage("Password must be at least 8 characters long.");
  }

  // Request chalte waqt button disable
  submitBtn.disabled = true;
  const originalText = submitBtn.textContent;
  submitBtn.textContent = "Creating account...";

  try {
    const res = await axios.post(`${API_BASE_URL}/auth/signup`, payload);

    // successHandler ka data: { ...userDetails, token }
    // (agar aapka successHandler data ko "data" key mein wrap karta hai to wo bhi handle hai)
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
    const msg =
      err.response?.data?.message ||
      (err.request
        ? "Server se connect nahi ho paya. Baad mein try karein."
        : "Something went wrong.");
    showMessage(msg);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  }
});