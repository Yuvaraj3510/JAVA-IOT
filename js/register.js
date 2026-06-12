const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[0-9]{10}$/;
const strongPasswordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;
const API_BASE_URL = "http://localhost:8080/api";

document.getElementById("registerForm")?.addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const result = document.getElementById("registerResult");
  const data = Object.fromEntries(new FormData(form).entries());
  const errors = [];

  if (!data.fullName.trim()) errors.push("Full name is required.");
  if (!emailPattern.test(data.email)) errors.push("Enter a valid email address.");
  if (!phonePattern.test(data.phone)) errors.push("Phone number must contain 10 digits.");
  if (!strongPasswordPattern.test(data.password)) errors.push("Password must be 8+ characters with uppercase, lowercase, number, and symbol.");
  if (data.password !== data.confirmPassword) errors.push("Passwords do not match.");

  result.className = `alert mt-3 ${errors.length ? "alert-danger" : "alert-success"}`;
  result.classList.remove("d-none");

  if (errors.length) {
    result.innerHTML = errors.join("<br>");
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: data.fullName.trim(),
        email: data.email.trim().toLowerCase(),
        phone: data.phone,
        password: data.password
      })
    });
    const apiResult = await response.json();

    if (!response.ok || !apiResult.success) {
      result.className = "alert alert-danger mt-3";
      result.textContent = apiResult.message || "Registration failed.";
      return;
    }

    result.className = "alert alert-success mt-3";
    result.textContent = "Registration successful. Redirecting to login page...";
    form.reset();
  } catch (error) {
    result.className = "alert alert-danger mt-3";
    result.textContent = "Backend is not reachable. Start Spring Boot and try again.";
    return;
  }

  setTimeout(() => {
    window.location.href = "login.html";
  }, 900);
});
