const API = "";

const categories = ["Living Room", "Bedroom", "Office", "Kitchen", "Luxury Villa"];

const fallbackProjects = [
    {
        projectId: 1,
        projectName: "Velvet Living Lounge",
        category: "Living Room",
        description: "Layered textures, sculptural lighting, and warm wood accents for a calm city apartment.",
        imageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
        budget: 850000
    },
    {
        projectId: 2,
        projectName: "Serene Bedroom Suite",
        category: "Bedroom",
        description: "Soft linen, hidden storage, and ambient bedside lighting for a restful master suite.",
        imageUrl: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
        budget: 620000
    },
    {
        projectId: 3,
        projectName: "Executive Work Studio",
        category: "Office",
        description: "A focused home office with acoustic panels, ergonomic planning, and refined built-ins.",
        imageUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
        budget: 740000
    },
    {
        projectId: 4,
        projectName: "Marble Kitchen Atelier",
        category: "Kitchen",
        description: "Statement stone counters, brass hardware, and integrated appliances for everyday hosting.",
        imageUrl: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80",
        budget: 1250000
    },
    {
        projectId: 5,
        projectName: "Courtyard Luxury Villa",
        category: "Luxury Villa",
        description: "A complete villa concept with indoor-outdoor living, layered lighting, and bespoke furniture.",
        imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
        budget: 4800000
    }
];

document.addEventListener("DOMContentLoaded", () => {
    setupNav();
    setupForms();
    loadFeaturedProjects();
    loadGallery();
    setupSlider();
    setupAdmin();
});

function setupNav() {
    const toggle = document.querySelector(".nav-toggle");
    const links = document.querySelector(".nav-links");
    if (!toggle || !links) return;
    toggle.addEventListener("click", () => links.classList.toggle("open"));
}

async function fetchJson(url, options) {
    const response = await fetch(url, {
        headers: { "Content-Type": "application/json" },
        ...options
    });
    if (!response.ok) {
        const error = await response.json().catch(() => ({ error: "Request failed" }));
        throw new Error(error.error || Object.values(error)[0] || "Request failed");
    }
    return response.status === 204 ? null : response.json();
}

async function getProjects() {
    try {
        return await fetchJson(`${API}/api/projects`);
    } catch (error) {
        return fallbackProjects;
    }
}

function currency(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(value || 0);
}

function projectCard(project) {
    return `
        <article class="card" data-category="${project.category}">
            <img src="${project.imageUrl}" alt="${project.projectName}">
            <div class="card-body">
                <span class="pill">${project.category}</span>
                <h3>${project.projectName}</h3>
                <p>${project.description}</p>
                <strong>${currency(project.budget)}</strong>
            </div>
        </article>
    `;
}

async function loadFeaturedProjects() {
    const target = document.querySelector("[data-featured-projects]");
    if (!target) return;
    const projects = await getProjects();
    target.innerHTML = projects.slice(0, 3).map(projectCard).join("");
}

async function loadGallery() {
    const target = document.querySelector("[data-gallery]");
    if (!target) return;

    const filterWrap = document.querySelector("[data-filters]");
    const searchInput = document.querySelector("[data-gallery-search]");
    const projects = await getProjects();
    target.innerHTML = projects.map(projectCard).join("");
    filterWrap.innerHTML = ["All", ...categories]
        .map((cat, index) => `<button class="filter-btn ${index === 0 ? "active" : ""}" data-filter="${cat}">${cat}</button>`)
        .join("");

    const applyGalleryFilters = () => {
        const selected = document.querySelector(".filter-btn.active")?.dataset.filter || "All";
        const search = (searchInput?.value || "").trim().toLowerCase();
        document.querySelectorAll("[data-gallery] .card").forEach((card) => {
            const text = card.textContent.toLowerCase();
            const categoryMatches = selected === "All" || card.dataset.category === selected;
            const searchMatches = !search || text.includes(search);
            card.style.display = categoryMatches && searchMatches ? "block" : "none";
        });
    };

    filterWrap.addEventListener("click", (event) => {
        if (!event.target.matches(".filter-btn")) return;
        document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"));
        event.target.classList.add("active");
        applyGalleryFilters();
    });
    searchInput?.addEventListener("input", applyGalleryFilters);
}

function setupSlider() {
    const slider = document.querySelector("[data-slider]");
    if (!slider) return;
    const slides = [...slider.querySelectorAll(".slide")];
    let index = 0;

    const show = (next) => {
        slides[index].classList.remove("active");
        index = (next + slides.length) % slides.length;
        slides[index].classList.add("active");
    };

    slider.querySelector("[data-next]").addEventListener("click", () => show(index + 1));
    slider.querySelector("[data-prev]").addEventListener("click", () => show(index - 1));
    setInterval(() => show(index + 1), 5000);
}

function validate(form) {
    let valid = true;
    form.querySelectorAll(".error").forEach((node) => node.textContent = "");
    form.querySelectorAll("[required]").forEach((input) => {
        const error = input.closest(".field").querySelector(".error");
        if (!input.value.trim()) {
            error.textContent = "This field is required";
            valid = false;
        } else if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
            error.textContent = "Enter a valid email address";
            valid = false;
        }
    });
    return valid;
}

function formData(form) {
    return Object.fromEntries(new FormData(form).entries());
}

function toast(message) {
    let node = document.querySelector(".toast");
    if (!node) {
        node = document.createElement("div");
        node.className = "toast";
        document.body.appendChild(node);
    }
    node.textContent = message;
    node.classList.add("show");
    setTimeout(() => node.classList.remove("show"), 3200);
}

function setupForms() {
    document.querySelectorAll("form[data-api]").forEach((form) => {
        form.addEventListener("submit", async (event) => {
            event.preventDefault();
            if (!validate(form)) return;
            try {
                await fetchJson(form.dataset.api, {
                    method: form.dataset.method || "POST",
                    body: JSON.stringify(formData(form))
                });
                form.reset();
                toast(form.dataset.success || "Saved successfully");
            } catch (error) {
                toast(error.message);
            }
        });
    });

    const loginForm = document.querySelector("[data-login]");
    if (loginForm) {
        loginForm.addEventListener("submit", async (event) => {
            event.preventDefault();
            if (!validate(loginForm)) return;
            try {
                const user = await fetchJson("/api/auth/login", {
                    method: "POST",
                    body: JSON.stringify(formData(loginForm))
                });
                localStorage.setItem("interiorUser", JSON.stringify(user));
                toast(`Welcome, ${user.name}`);
            } catch (error) {
                toast(error.message);
            }
        });
    }
}

async function setupAdmin() {
    const statsTarget = document.querySelector("[data-admin-stats]");
    const tableTarget = document.querySelector("[data-project-table]");
    const bookingTarget = document.querySelector("[data-booking-table]");
    const contactTarget = document.querySelector("[data-contact-table]");
    const projectForm = document.querySelector("[data-project-form]");
    if (!statsTarget || !tableTarget || !projectForm) return;

    const refreshStats = async () => {
        const stats = await fetchJson("/api/admin/stats").catch(() => ({
            totalUsers: 0,
            totalProjects: fallbackProjects.length,
            totalBookings: 0,
            totalContacts: 0
        }));
        statsTarget.innerHTML = `
            <div class="stat"><strong>${stats.totalUsers}</strong><span>Users</span></div>
            <div class="stat"><strong>${stats.totalProjects}</strong><span>Projects</span></div>
            <div class="stat"><strong>${stats.totalBookings}</strong><span>Bookings</span></div>
            <div class="stat"><strong>${stats.totalContacts}</strong><span>Messages</span></div>
        `;
    };

    const refreshProjects = async () => {
        const projects = await getProjects();
        tableTarget.innerHTML = projects.map((project) => `
            <tr>
                <td>${project.projectName}</td>
                <td>${project.category}</td>
                <td>${currency(project.budget)}</td>
                <td class="actions">
                    <button class="mini-btn" data-edit="${project.projectId}">Edit</button>
                    <button class="mini-btn danger" data-delete="${project.projectId}">Delete</button>
                </td>
            </tr>
        `).join("");

        tableTarget.querySelectorAll("[data-edit]").forEach((button) => {
            button.addEventListener("click", () => {
                const project = projects.find((item) => String(item.projectId) === button.dataset.edit);
                Object.entries(project).forEach(([key, value]) => {
                    const field = projectForm.elements[key];
                    if (field) field.value = value;
                });
            });
        });

        tableTarget.querySelectorAll("[data-delete]").forEach((button) => {
            button.addEventListener("click", async () => {
                await fetchJson(`/api/projects/${button.dataset.delete}`, { method: "DELETE" });
                toast("Project deleted");
                refreshProjects();
                refreshStats();
            });
        });
    };

    const refreshBookings = async () => {
        if (!bookingTarget) return;
        const bookings = await fetchJson("/api/bookings").catch(() => []);
        bookingTarget.innerHTML = bookings.map((booking) => `
            <tr>
                <td>${booking.customerName}</td>
                <td>${booking.phone}</td>
                <td>${booking.email}</td>
                <td>${booking.serviceType}</td>
                <td>${booking.bookingDate}</td>
                <td><button class="mini-btn danger" data-delete-booking="${booking.bookingId}">Delete</button></td>
            </tr>
        `).join("");

        bookingTarget.querySelectorAll("[data-delete-booking]").forEach((button) => {
            button.addEventListener("click", async () => {
                await fetchJson(`/api/bookings/${button.dataset.deleteBooking}`, { method: "DELETE" });
                toast("Booking removed");
                refreshBookings();
                refreshStats();
            });
        });
    };

    const refreshContacts = async () => {
        if (!contactTarget) return;
        const contacts = await fetchJson("/api/contacts").catch(() => []);
        contactTarget.innerHTML = contacts.map((contact) => `
            <tr>
                <td>${contact.name}</td>
                <td>${contact.email}</td>
                <td>${contact.message}</td>
            </tr>
        `).join("");
    };

    projectForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (!validate(projectForm)) return;
        const data = formData(projectForm);
        const id = data.projectId;
        delete data.projectId;
        await fetchJson(id ? `/api/projects/${id}` : "/api/projects", {
            method: id ? "PUT" : "POST",
            body: JSON.stringify(data)
        });
        projectForm.reset();
        toast(id ? "Project updated" : "Project added");
        refreshProjects();
        refreshBookings();
        refreshContacts();
        refreshStats();
    });

    refreshStats();
    refreshProjects();
    refreshBookings();
    refreshContacts();
}
