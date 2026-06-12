function renderReports(users, bookings) {
  const target = document.getElementById("reportCards");
  if (!target) return;
  const reports = [
    ["Users", users.length, "bi-people"],
    ["Projects", projects.length, "bi-images"],
    ["Categories", categories.length, "bi-grid"],
    ["Bookings", bookings.length, "bi-calendar-check"]
  ];
  target.innerHTML = reports.map(([label, value, icon]) => `
    <div class="col-sm-6 col-lg-3">
      <div class="info-card">
        <i class="bi ${icon}"></i>
        <h3>${value}</h3>
        <p class="mb-0">${label}</p>
      </div>
    </div>
  `).join("");
}

async function renderAdminTables() {
  let users = [];
  let bookings = [];

  try {
    const [usersResponse, bookingsResponse] = await Promise.all([
      fetch(`${API_BASE_URL}/admin/users`),
      fetch(`${API_BASE_URL}/bookings`)
    ]);

    if (usersResponse.ok) users = await usersResponse.json();
    if (bookingsResponse.ok) bookings = await bookingsResponse.json();
  } catch (error) {
    console.warn("Backend is not reachable for admin data.", error);
  }

  renderReports(users, bookings);

  document.getElementById("adminUsers").innerHTML = users.length
    ? users.map(user => `<tr><td>${user.fullName}</td><td>${user.email}</td><td>${user.phone}</td><td>${new Date(user.createdAt).toLocaleDateString()}</td></tr>`).join("")
    : `<tr><td colspan="4">No registered users found.</td></tr>`;

  document.getElementById("adminProjects").innerHTML = projects
    .map(project => `<tr><td>${project.name}</td><td>${project.category}</td><td>${formatCurrency(project.cost)}</td><td>${project.designer}</td></tr>`)
    .join("");

  document.getElementById("adminCategories").innerHTML = categories
    .map(category => `<tr><td>${category.id}</td><td>${category.name}</td></tr>`)
    .join("");

  document.getElementById("adminBookings").innerHTML = bookings.length
    ? bookings.map(booking => {
      return `<tr><td>${booking.bookingCode}</td><td>${booking.user?.fullName || "Customer"}</td><td>${booking.project?.projectName || "Project removed"}</td><td>${booking.preferredDate}</td><td><span class="tag">${booking.status}</span></td></tr>`;
    }).join("")
    : `<tr><td colspan="5">No bookings found.</td></tr>`;
}

document.addEventListener("interiorDataReady", renderAdminTables);
