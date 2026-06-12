function setupBookingForm() {
  const form = document.getElementById("bookingForm");
  const select = document.getElementById("bookingProjectType");
  const result = document.getElementById("bookingResult");
  if (!form || !select || !result) return;

  const selectedProjectId = new URLSearchParams(window.location.search).get("project");
  select.innerHTML = projects.map(project => `
    <option value="${project.id}" ${String(project.id) === selectedProjectId ? "selected" : ""}>${project.name} - ${project.category}</option>
  `).join("");

  if (form.dataset.bookingBound === "true") return;
  form.dataset.bookingBound = "true";

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    const booking = {
      projectId: Number(data.projectType),
      customerName: data.customerName,
      email: data.email.trim().toLowerCase(),
      phone: data.phone,
      preferredDate: data.preferredDate,
      budget: Number(data.budget),
      address: data.address,
      notes: data.notes,
      notes: data.notes
    };

    let apiResult;
    try {
      const response = await fetch(`${API_BASE_URL}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(booking)
      });
      apiResult = await response.json();

      if (!response.ok || !apiResult.success) {
        throw new Error(apiResult.message || "Booking request failed");
      }
    } catch (error) {
      result.classList.remove("d-none");
      result.innerHTML = `<strong>Booking failed.</strong><p class="mb-0">Start Spring Boot and try again.</p>`;
      return;
    }

    result.classList.remove("d-none");
    result.innerHTML = `
      <strong>Booking confirmed.</strong>
      <p class="mb-1">Booking ID: <strong>${apiResult.bookingCode}</strong></p>
      <p class="mb-0">Email confirmation prepared for ${booking.email}.</p>
    `;
    form.reset();
    form.classList.remove("was-validated");
  });
}

document.addEventListener("DOMContentLoaded", setupBookingForm);
document.addEventListener("interiorDataReady", setupBookingForm);
