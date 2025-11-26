// Utility: get references
const resultsContainer = document.getElementById("resultsContainer");
const companiesContainer = document.getElementById("companiesContainer");
const noResultsMessage = document.getElementById("noResultsMessage");
const routeLabel = document.getElementById("routeLabel");
const searchForm = document.getElementById("searchForm");
const searchBar = document.getElementById("searchBar");
const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");
const yearSpan = document.getElementById("year");

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

let lastSearch = {
  from: "",
  to: "",
  date: ""
};

// Create service card HTML
function createServiceCard(company, service) {
  const col = document.createElement("div");
  col.className = "col-md-6 col-lg-4";

  const price = service.price;
  const card = document.createElement("div");
  card.className = "card h-100 shadow-sm company-card";

  card.innerHTML = `
    <div class="card-body d-flex flex-column">
      <div class="d-flex align-items-center mb-2">
        <div class="rounded-circle me-2" style="width:34px;height:34px;background:${company.logoColor};"></div>
        <div>
          <h5 class="card-title mb-0">${company.name}</h5>
          <small class="text-muted">${service.from} → ${service.to}</small>
        </div>
      </div>
      <div class="d-flex justify-content-between align-items-center mb-2">
        <span class="badge-category">${service.busType}</span>
        <span class="text-muted small">
          <i class="bi bi-star-fill text-warning"></i> ${company.rating}
        </span>
      </div>
      <p class="small text-muted mb-3">
        ${company.description}
      </p>
      <ul class="list-unstyled small mb-3">
        <li><strong>Departure:</strong> ${service.departureTime}</li>
        <li><strong>Arrival:</strong> ${service.arrivalTime}</li>
        <li><strong>Date:</strong> ${service.date}</li>
        <li><strong>Seats left:</strong> ${service.seatsAvailable}</li>
      </ul>
      <div class="d-flex justify-content-between align-items-center mt-auto">
        <div>
          <span class="price-tag">Rs ${price.toLocaleString()}</span>
        </div>
        <button class="btn btn-sm btn-accent px-3 book-btn" data-company-id="${
          company.id
        }" data-service-id="${service.id}">
          Select Ticket
        </button>
      </div>
    </div>
  `;

  col.appendChild(card);
  return col;
}

// Populate company cards (for section at bottom)
function renderCompanies() {
  if (!companiesContainer) return;
  companiesContainer.innerHTML = "";
  busCompanies.forEach((c) => {
    const col = document.createElement("div");
    col.className = "col-md-4";
    const card = document.createElement("div");
    card.className = "card company-card h-100";
    card.dataset.companyId = c.id;

    const avgPrice =
      c.services.reduce((sum, s) => sum + s.price, 0) / (c.services.length || 1);
    const categories = Array.from(new Set(c.services.map((s) => s.busType))).join(
      " • "
    );

    card.innerHTML = `
      <div class="card-body d-flex flex-column company-card-body">
        <div class="d-flex align-items-center mb-3 company-card-header">
          <div class="company-logo-circle me-2" style="background:${c.logoColor};"></div>
          <div>
            <h5 class="card-title mb-0">${c.name}</h5>
            <small class="text-muted">${c.category}</small>
          </div>
        </div>
        <p class="small text-muted flex-grow-1 mb-2">
          ${c.description}
        </p>
        <div class="d-flex flex-wrap align-items-center mb-2 gap-1 small">
          <span class="badge-category">Classes: ${categories}</span>
          <span class="text-muted ms-auto">
            <i class="bi bi-star-fill text-warning"></i> ${c.rating}
          </span>
        </div>
        <div class="d-flex justify-content-between align-items-center mt-1">
          <span class="price-tag small">From Rs ${Math.round(avgPrice).toLocaleString()}</span>
          <button class="btn btn-sm btn-outline-primary view-company-btn" data-company-id="${
            c.id
          }">
            View buses
          </button>
        </div>
      </div>
    `;

    col.appendChild(card);
    companiesContainer.appendChild(col);
  });
}

// Show all services initially (or after search)
function renderServices(filterText = "") {
  if (!resultsContainer) return;
  resultsContainer.innerHTML = "";

  const categoryValue = categoryFilter ? categoryFilter.value : "";
  const priceValue = priceFilter ? priceFilter.value : "";

  let count = 0;

  busCompanies.forEach((company) => {
    company.services.forEach((service) => {
      // Basic filter by search text
      const combinedText = `${company.name} ${service.from} ${service.to}`.toLowerCase();
      if (filterText && !combinedText.includes(filterText.toLowerCase())) return;

      // Filter by search route (from/to/date) if provided
      if (lastSearch.from && lastSearch.to) {
        if (
          service.from.toLowerCase() !== lastSearch.from.toLowerCase() ||
          service.to.toLowerCase() !== lastSearch.to.toLowerCase()
        ) {
          return;
        }
      }
      if (lastSearch.date && service.date !== lastSearch.date) {
        return;
      }

      // Category filter
      if (categoryValue && service.busType !== categoryValue) return;

      // Price filter
      const price = service.price;
      if (priceValue === "low" && price >= 1500) return;
      if (priceValue === "mid" && (price < 1500 || price > 2500)) return;
      if (priceValue === "high" && price <= 2500) return;

      const cardCol = createServiceCard(company, service);
      resultsContainer.appendChild(cardCol);
      count++;
    });
  });

  if (noResultsMessage) {
    noResultsMessage.classList.toggle("d-none", count !== 0);
  }

  attachBookingButtonHandlers();
}

// Booking modal logic (register + login)
function attachBookingButtonHandlers() {
  const buttons = document.querySelectorAll(".book-btn");
  const modalEl = document.getElementById("bookingModal");
  if (!modalEl) return;
  const bookingModal = bootstrap.Modal.getOrCreateInstance(modalEl);

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const companyId = parseInt(btn.dataset.companyId || "0", 10);
      const serviceId = btn.dataset.serviceId;
      const company = busCompanies.find((c) => c.id === companyId);
      const service = company?.services.find((s) => s.id === serviceId);

      if (company && service) {
        document.getElementById("bookingModalLabel").textContent =
          "Passenger Account - " +
          company.name +
          " (" +
          service.from +
          " → " +
          service.to +
          ")";
      }

      bookingModal.show();
    });
  });

  const registrationForm = document.getElementById("registrationForm");
  const loginForm = document.getElementById("loginForm");

  if (registrationForm) {
    registrationForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Registration successful! (Demo only) Ticket confirmed.");
      bootstrap.Modal.getInstance(modalEl)?.hide();
      registrationForm.reset();
      loginForm?.reset();
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Login successful! (Demo only) Ticket confirmed.");
      bootstrap.Modal.getInstance(modalEl)?.hide();
      loginForm.reset();
      registrationForm?.reset();
    });
  }
}

// Handle search form
if (searchForm) {
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const from = document.getElementById("fromInput").value.trim();
    const to = document.getElementById("toInput").value.trim();
    const date = document.getElementById("dateInput").value;

    lastSearch = { from, to, date };
    if (routeLabel) {
      routeLabel.textContent = `for ${from || "Any"} → ${to || "Any"}`;
    }
    renderServices(searchBar ? searchBar.value.trim() : "");

    const resultsSection = document.getElementById("results-section");
    if (resultsSection) {
      resultsSection.scrollIntoView({ behavior: "smooth" });
    }
  });
}

// Search bar & filters
if (searchBar) {
  searchBar.addEventListener("input", () => {
    renderServices(searchBar.value.trim());
  });
}

if (categoryFilter) {
  categoryFilter.addEventListener("change", () => {
    renderServices(searchBar ? searchBar.value.trim() : "");
  });
}

if (priceFilter) {
  priceFilter.addEventListener("change", () => {
    renderServices(searchBar ? searchBar.value.trim() : "");
  });
}

// Show all services for a given company (all categories / routes)
function showCompanyServices(companyId) {
  const company = busCompanies.find((c) => c.id === companyId);
  if (!company || !resultsContainer) return;

  lastSearch = { from: "", to: "", date: "" };
  if (routeLabel) {
    routeLabel.textContent = `for ${company.name}`;
  }
  resultsContainer.innerHTML = "";

  company.services.forEach((service) => {
    const cardCol = createServiceCard(company, service);
    resultsContainer.appendChild(cardCol);
  });

  attachBookingButtonHandlers();

  const resultsSection = document.getElementById("results-section");
  if (resultsSection) {
    resultsSection.scrollIntoView({ behavior: "smooth" });
  }
}

// Company cards: show only that company's services when clicked
function attachCompanyCardHandlers() {
  const companyButtons = document.querySelectorAll(".view-company-btn");
  const companyCards = document.querySelectorAll(".company-card[data-company-id]");

  companyButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const companyId = parseInt(btn.dataset.companyId || "0", 10);
      showCompanyServices(companyId);
    });
  });

  companyCards.forEach((card) => {
    card.addEventListener("click", () => {
      const companyId = parseInt(card.dataset.companyId || "0", 10);
      showCompanyServices(companyId);
    });
  });
}

// Initial render on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  renderCompanies();
  renderServices();
  attachCompanyCardHandlers();
});


