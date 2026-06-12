const API_BASE_URL = "http://localhost:8080/api";

document.getElementById("loginForm")?.addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const result = document.getElementById("loginResult");
  const data = Object.fromEntries(new FormData(form).entries());
  let apiResult;

  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: data.email.trim().toLowerCase(),
        password: data.password
      })
    });
    apiResult = await response.json();

    if (!response.ok || !apiResult.success) {
      result.className = "alert alert-danger mt-3";
      result.textContent = apiResult.message || "Invalid email or password.";
      return;
    }
  } catch (error) {
    result.className = "alert alert-danger mt-3";
    result.textContent = "Backend is not reachable. Start Spring Boot and try again.";
    return;
  }

  const session = {
    userId: apiResult.userId,
    email: apiResult.email.toLowerCase(),
    fullName: apiResult.fullName,
    loginAt: new Date().toISOString()
  };
  const storage = data.remember ? localStorage : sessionStorage;
  storage.setItem("interiorSession", JSON.stringify(session));
  result.className = "alert alert-success mt-3";
  result.textContent = `Welcome, ${apiResult.fullName}. Redirecting to home page...`;

  setTimeout(() => {
    window.location.href = "index.html";
  }, 900);
});
