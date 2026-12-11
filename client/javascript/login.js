
// import axios from "axios";
const API_BASE_URL = "https://ev-finder-uni-project-bknd.vercel.app/api";
const loginForm = document.querySelector("form");

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  try {
    const response = await axios.post(
      `${API_BASE_URL}/auth/login`,
      {
        email,
        password,
      }
    );

    // Save token
    localStorage.setItem("token", response.data.token);

    // Save user data
    localStorage.setItem(
      "user",
      JSON.stringify(response.data.data)
    );

    alert("Login successful!");

    // Redirect after login
    if(response.data.data.role === "customer") {

      window.location.href = "customer-home.html";
    } else if (response.data.data.role === "provider") {
      window.location.href = "provider-dashboard.html";

    }

  } catch (error) {
    console.log(error);

    alert(
      error.response?.data?.message || "Invalid email or password"
    );
  }
});
