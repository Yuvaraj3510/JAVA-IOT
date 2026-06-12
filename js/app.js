const API_BASE_URL = "http://localhost:8080/api";

let categories = [
  {
    id: 1,
    name: "Living Room",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    name: "Bedroom",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    name: "Kitchen",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4,
    name: "Office",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 5,
    name: "Luxury Villa",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
  }
];

let projects = [
  {
    id: 101,
    name: "Urban Calm Living Suite",
    categoryId: 1,
    category: "Living Room",
    description: "A soft neutral living room with layered seating, warm lighting, textured walls, and concealed storage.",
    cost: 245000,
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80",
    materials: "Oak veneer, linen upholstery, brass profile lighting, engineered marble",
    timeline: "5 weeks",
    designer: "Aarav Mehta"
  },
  {
    id: 102,
    name: "Serene Master Bedroom",
    categoryId: 2,
    category: "Bedroom",
    description: "A restful bedroom concept with custom wardrobe panels, soft indirect lighting, and compact reading corners.",
    cost: 185000,
    image: "https://images.unsplash.com/photo-1617325247661-675ab4b64b3a?auto=format&fit=crop&w=1000&q=80",
    materials: "Laminate panels, bouclé headboard, warm LED strips, matte black hardware",
    timeline: "4 weeks",
    designer: "Nisha Rao"
  },
  {
    id: 103,
    name: "Modular Chef Kitchen",
    categoryId: 3,
    category: "Kitchen",
    description: "A bright modular kitchen with efficient work triangle, quartz countertop, tall storage, and breakfast ledge.",
    cost: 320000,
    image: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=1000&q=80",
    materials: "Quartz, acrylic shutters, soft-close channels, ceramic backsplash",
    timeline: "6 weeks",
    designer: "Kabir Sethi"
  },
  {
    id: 104,
    name: "Executive Work Studio",
    categoryId: 4,
    category: "Office",
    description: "A focused office interior with acoustic wall treatment, ergonomic furniture, and calm task lighting.",
    cost: 275000,
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=80",
    materials: "Acoustic felt, powder-coated metal, oak desk, anti-glare lighting",
    timeline: "5 weeks",
    designer: "Rhea Kapoor"
  },
  {
    id: 105,
    name: "Signature Villa Residence",
    categoryId: 5,
    category: "Luxury Villa",
    description: "A full villa interior package with double-height living, premium finishes, statement lighting, and custom furniture.",
    cost: 1250000,
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=80",
    materials: "Italian marble, teak veneer, designer lighting, leather accents",
    timeline: "14 weeks",
    designer: "Ira Malhotra"
  },
  {
    id: 106,
    name: "Compact Apartment Kitchen",
    categoryId: 3,
    category: "Kitchen",
    description: "A smart compact kitchen with tall pantry storage, appliance garage, and durable easy-clean finishes.",
    cost: 210000,
    image: "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&w=1000&q=80",
    materials: "HDHMR board, laminate, granite, tandem drawers",
    timeline: "4 weeks",
    designer: "Nisha Rao"
  }
];

const formatCurrency = value => new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
}).format(value);

function normalizeCategory(category) {
  return {
    id: category.categoryId,
    name: category.categoryName,
    image: categories.find(item => item.name === category.categoryName)?.image || "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80"
  };
}

function normalizeProject(project) {
  return {
    id: project.projectId,
    name: project.projectName,
    categoryId: project.category?.categoryId,
    category: project.category?.categoryName || "Interior",
    description: project.description,
    cost: Number(project.cost),
    image: project.imageUrl,
    materials: project.materialsUsed,
    timeline: project.timeline,
    designer: project.designerName
  };
}

async function loadBackendData() {
  try {
    const [categoryResponse, projectResponse] = await Promise.all([
      fetch(`${API_BASE_URL}/categories`),
      fetch(`${API_BASE_URL}/projects`)
    ]);

    if (!categoryResponse.ok || !projectResponse.ok) {
      throw new Error("Backend data request failed");
    }

    categories = (await categoryResponse.json()).map(normalizeCategory);
    projects = (await projectResponse.json()).map(normalizeProject);
  } catch (error) {
    console.warn("Using local demo data because backend is not reachable.", error);
  }
}

function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  if (!grid) return;
  grid.innerHTML = categories.map(category => `
    <div class="col-sm-6 col-lg">
      <a class="category-card d-block h-100" href="gallery.html?category=${category.id}">
        <img src="${category.image}" alt="${category.name}">
        <div class="card-body">
          <h3 class="h5 fw-bold mb-0">${category.name}</h3>
        </div>
      </a>
    </div>
  `).join("");
}

function projectCard(project) {
  return `
    <div class="col-md-6 col-lg-4">
      <article class="project-card">
        <img src="${project.image}" alt="${project.name}">
        <div class="card-body">
          <span class="tag">${project.category}</span>
          <h3 class="h5 fw-bold mt-3">${project.name}</h3>
          <p>${project.description}</p>
          <p class="price">${formatCurrency(project.cost)}</p>
          <div class="d-flex gap-2 flex-wrap">
            <a class="btn btn-outline-dark btn-sm" href="project-details.html?id=${project.id}">View Details</a>
            <a class="btn btn-gold btn-sm" href="booking.html?project=${project.id}">Book Consultation</a>
          </div>
        </div>
      </article>
    </div>
  `;
}

function renderFeaturedProjects() {
  const grid = document.getElementById("featuredProjects");
  if (!grid) return;
  grid.innerHTML = projects.slice(0, 3).map(projectCard).join("");
}

function setupGallery() {
  const grid = document.getElementById("projectGrid");
  const search = document.getElementById("projectSearch");
  const filter = document.getElementById("categoryFilter");
  if (!grid || !search || !filter) return;

  filter.innerHTML += categories.map(category => `<option value="${category.id}">${category.name}</option>`).join("");
  const initialCategory = new URLSearchParams(window.location.search).get("category");
  if (initialCategory) filter.value = initialCategory;

  const render = () => {
    const keyword = search.value.trim().toLowerCase();
    const categoryId = filter.value;
    const visibleProjects = projects.filter(project => {
      const matchesSearch = `${project.name} ${project.category} ${project.description}`.toLowerCase().includes(keyword);
      const matchesCategory = categoryId === "all" || String(project.categoryId) === categoryId;
      return matchesSearch && matchesCategory;
    });
    grid.innerHTML = visibleProjects.length
      ? visibleProjects.map(projectCard).join("")
      : `<div class="col-12"><div class="alert alert-warning">No projects found for your search.</div></div>`;
  };

  search.addEventListener("input", render);
  filter.addEventListener("change", render);
  render();
}

function renderProjectDetails() {
  const target = document.getElementById("projectDetails");
  if (!target) return;
  const id = Number(new URLSearchParams(window.location.search).get("id")) || projects[0].id;
  const project = projects.find(item => item.id === id) || projects[0];
  target.innerHTML = `
    <div class="detail-hero">
      <img src="${project.image}" alt="${project.name}">
      <div>
        <p class="eyebrow">${project.category}</p>
        <h1 class="page-title">${project.name}</h1>
        <p class="lead">${project.description}</p>
        <p class="price">${formatCurrency(project.cost)}</p>
        <a class="btn btn-gold" href="booking.html?project=${project.id}">Book Consultation</a>
      </div>
    </div>
    <div class="detail-list">
      <div><strong>Materials Used</strong><p class="mb-0">${project.materials}</p></div>
      <div><strong>Cost Estimation</strong><p class="mb-0">${formatCurrency(project.cost)}</p></div>
      <div><strong>Timeline</strong><p class="mb-0">${project.timeline}</p></div>
      <div><strong>Designer Details</strong><p class="mb-0">${project.designer}, Senior Interior Designer</p></div>
    </div>
  `;
}

function setupContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }
    const fields = form.querySelectorAll("input, textarea");
    const payload = {
      name: fields[0].value,
      email: fields[1].value,
      subject: fields[2].value,
      message: fields[3].value
    };

    try {
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error("Message request failed");
      alert("Your message has been saved. Our team will contact you soon.");
    } catch (error) {
      alert("Backend is not reachable. Please start Spring Boot and try again.");
      return;
    }

    form.reset();
    form.classList.remove("was-validated");
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadBackendData();
  renderCategories();
  renderFeaturedProjects();
  setupGallery();
  renderProjectDetails();
  setupContactForm();
  document.dispatchEvent(new Event("interiorDataReady"));
});
