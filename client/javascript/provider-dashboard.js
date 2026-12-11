const API_BASE_URL = "https://ev-finder-uni-project-bknd.vercel.app/api";
const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user") || "{}");
const tbody = document.querySelector(".table tbody");

function authHeaders() {
  return { Authorization: `Bearer ${token}` };
}
function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}
function showNotice(message, isError = false) {
  let notice = document.getElementById("dashboard-message");
  if (!notice) {
    notice = document.createElement("p");
    notice.id = "dashboard-message";
    notice.style.margin = "12px 0";
    document.querySelector(".section-title").before(notice);
  }
  notice.textContent = message;
  notice.style.color = isError ? "#dc2626" : "#16a34a";
}
function typeLabel(type) {
  return ({
    charging: "⚡ Charging",
    repair: "🔧 Repair",
    "battery-swap": "🔋 Battery Swap",
    towing: "🚚 Towing",
    puncture: "🛞 Puncture / Tyre"
  })[type] || type;
}
async function loadMyServices() {
  if (!token) {
    window.location.href = "login.html";
    return;
  }
  if (user.role && user.role !== "provider") {
    window.location.href = "customer-home.html";
    return;
  }
  try {
    const res = await axios.get(`${API_BASE_URL}/services/myservices`, {
      headers: authHeaders()
    });
    const services = res.data?.data ?? [];
    tbody.innerHTML = "";

    if (!services.length) {
      tbody.innerHTML = '<tr><td colspan="5">You have not added any services yet.</td></tr>';
    } else {
      services.forEach(service => {
        const id = service._id;
        const row = document.createElement("tr");
        row.innerHTML = `
          <td data-label="Title">${escapeHTML(service.title)}</td>
          <td data-label="Type"><span class="badge badge-charging">${escapeHTML(typeLabel(service.type))}</span></td>
          <td data-label="Price">${service.price == null ? "-" : `Rs ${escapeHTML(service.price)} ${escapeHTML(service.priceUnit || "")}`}</td>
          <td data-label="Available">
            <label class="switch">
              <input type="checkbox" ${service.isAvailable !== false ? "checked" : ""} data-available="${escapeHTML(id)}" aria-label="Available">
              <span class="slider"></span>
            </label>
          </td>
          <td data-label="Actions"><div class="actions">
            <a href="add-service.html?id=${encodeURIComponent(id)}" class="btn btn-outline btn-sm">Edit</a>
            <button type="button" class="btn btn-danger btn-sm" data-delete="${escapeHTML(id)}">Delete</button>
          </div></td>`;
        tbody.appendChild(row);
      });
    }
    const statNums = document.querySelectorAll(".stats .num");
    if (statNums[0]) statNums[0].textContent = services.length;
    if (statNums[1]) statNums[1].textContent = services.filter(s => s.isAvailable !== false).length;
    if (statNums[2]) statNums[2].textContent = services.filter(s => s.isAvailable === false).length;
    if (statNums[3]) statNums[3].textContent = "—";
  } catch (err) {
    showNotice(err.response?.data?.message || "Services load nahi ho sakin.", true);
  }
}

tbody.addEventListener("click", async (e) => {
  const button = e.target.closest("[data-delete]");
  if (!button) return;
  const id = button.dataset.delete;
  if (!confirm("Kya aap is service ko delete karna chahte hain?")) return;
  button.disabled = true;
  try {
    await axios.delete(`${API_BASE_URL}/services/${encodeURIComponent(id)}`, {
      headers: authHeaders()
    });
    showNotice("Service deleted successfully.");
    await loadMyServices();
  } catch (err) {
    showNotice(err.response?.data?.message || "Service delete nahi hui.", true);
    button.disabled = false;
  }
});

tbody.addEventListener("change", async (e) => {
  const input = e.target.closest("[data-available]");
  if (!input) return;
  try {
    await axios.put(`${API_BASE_URL}/services/${encodeURIComponent(input.dataset.available)}`,
      { isAvailable: input.checked }, { headers: authHeaders() });
    showNotice("Availability updated.");
  } catch (err) {
    input.checked = !input.checked;
    showNotice(err.response?.data?.message || "Availability update nahi hui.", true);
  }
});

document.querySelectorAll(".logout").forEach(link => {
  link.addEventListener("click", () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  });
});
loadMyServices();
