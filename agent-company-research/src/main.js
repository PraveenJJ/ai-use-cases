const API_BASE = "";

// DOM Elements
const form = document.getElementById("research-form");
const companyInput = document.getElementById("company-name");
const descriptionInput = document.getElementById("company-description");
const submitBtn = document.getElementById("submit-btn");

const emptyState = document.getElementById("empty-state");
const loadingState = document.getElementById("loading-state");
const errorState = document.getElementById("error-state");
const resultsContent = document.getElementById("results-content");

const loadingCompanyName = document.getElementById("loading-company-name");
const errorMessage = document.getElementById("error-message");
const retryBtn = document.getElementById("retry-btn");

const historySection = document.getElementById("history-section");
const historyList = document.getElementById("history-list");

// State
let searchHistory = JSON.parse(localStorage.getItem("researchHistory") || "[]");

// ===== State Management =====
function showState(state) {
  emptyState.style.display = "none";
  loadingState.style.display = "none";
  errorState.style.display = "none";
  resultsContent.style.display = "none";

  switch (state) {
    case "empty":
      emptyState.style.display = "flex";
      break;
    case "loading":
      loadingState.style.display = "flex";
      break;
    case "error":
      errorState.style.display = "flex";
      break;
    case "results":
      resultsContent.style.display = "block";
      break;
  }
}

// ===== Loading Steps Animation =====
function animateLoadingSteps() {
  const steps = ["step-search", "step-analyze", "step-compile"];
  let current = 0;

  const interval = setInterval(() => {
    if (current > 0) {
      document.getElementById(steps[current - 1]).classList.remove("active");
      document.getElementById(steps[current - 1]).classList.add("done");
    }
    if (current < steps.length) {
      document.getElementById(steps[current]).classList.add("active");
      current++;
    } else {
      clearInterval(interval);
    }
  }, 3000);

  return interval;
}

function resetLoadingSteps() {
  ["step-search", "step-analyze", "step-compile"].forEach((id) => {
    const el = document.getElementById(id);
    el.classList.remove("active", "done");
  });
}

// ===== Form Submission =====
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const companyName = companyInput.value.trim();
  const description = descriptionInput.value.trim();

  if (!companyName) return;

  await performResearch(companyName, description);
});

retryBtn.addEventListener("click", () => {
  const companyName = companyInput.value.trim();
  const description = descriptionInput.value.trim();
  if (companyName) {
    performResearch(companyName, description);
  } else {
    showState("empty");
  }
});

async function performResearch(companyName, description) {
  // Show loading
  showState("loading");
  loadingCompanyName.textContent = companyName;
  submitBtn.classList.add("loading");
  submitBtn.disabled = true;
  resetLoadingSteps();
  const stepInterval = animateLoadingSteps();

  try {
    const response = await fetch(`${API_BASE}/api/research`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ companyName, description }),
    });

    clearInterval(stepInterval);

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.error || result.details || "Research failed");
    }

    // Render results
    renderResults(result.data, result.meta, result.report);
    showState("results");

    // Save to history
    addToHistory(companyName);
  } catch (error) {
    clearInterval(stepInterval);
    console.error("Research error:", error);
    errorMessage.textContent = error.message || "Something went wrong. Please check your connection and try again.";
    showState("error");
  } finally {
    submitBtn.classList.remove("loading");
    submitBtn.disabled = false;
  }
}

// ===== Render Results =====
function renderResults(data, meta, report) {
  // Header
  document.getElementById("result-company-name").textContent = data.companyName || "Company";
  document.getElementById("result-summary").textContent = data.summary || "";
  document.getElementById("result-duration").textContent = `⏱ ${meta?.researchDuration || "N/A"}`;
  document.getElementById("result-file").textContent = `📄 ${report?.fileName || "report.md"}`;

  // Build cards
  const grid = document.getElementById("results-grid");
  grid.innerHTML = "";

  const cards = [
    {
      icon: "🎯",
      title: "Vision & Mission",
      content: buildVisionMission(data.visionMission),
    },
    {
      icon: "👥",
      title: "Employee Headcount",
      content: buildStat(data.employeeHeadcount?.count, data.employeeHeadcount?.source),
    },
    {
      icon: "🌍",
      title: "Global Offices",
      content: buildOffices(data.globalOffices),
    },
    {
      icon: "💰",
      title: "Revenue (Last Year)",
      content: buildRevenue(data.revenueLastYear),
    },
    {
      icon: "📈",
      title: "Revenue Forecast",
      content: buildRevenue(data.revenueForecast),
    },
    {
      icon: "🚀",
      title: "Growth Plan",
      content: buildListSection(data.growthPlan?.summary, data.growthPlan?.keyInitiatives),
    },
    {
      icon: "🔍",
      title: "Focus This Year",
      content: buildListSection(data.focusThisYear?.summary, data.focusThisYear?.keyAreas),
    },
    {
      icon: "⭐",
      title: "Employee Reviews",
      content: buildReviews(data.employeeReviews),
    },
    {
      icon: "🎁",
      title: "Employee Perks",
      content: buildPerks(data.employeePerks),
    },
  ];

  cards.forEach((card, index) => {
    const el = document.createElement("div");
    el.className = "result-card";
    el.style.animationDelay = `${index * 0.08}s`;
    el.innerHTML = `
      <div class="card-header">
        <div class="card-icon">${card.icon}</div>
        <div class="card-title">${card.title}</div>
      </div>
      <div class="card-body">${card.content}</div>
    `;
    grid.appendChild(el);
  });

  // Sources (collapsible)
  const sourcesSection = document.getElementById("results-sources");
  const sourcesList = document.getElementById("sources-list");
  if (data.sources && data.sources.length > 0) {
    sourcesSection.style.display = "block";
    sourcesSection.classList.remove("expanded");
    sourcesList.innerHTML = data.sources
      .map((src) => {
        if (src.startsWith("http")) {
          return `<li><a href="${src}" target="_blank" rel="noopener">${src}</a></li>`;
        }
        return `<li>${src}</li>`;
      })
      .join("");
  } else {
    sourcesSection.style.display = "none";
  }
}

// ===== Card Content Builders =====
function buildVisionMission(vm) {
  if (!vm) return '<span class="card-source">Data not available</span>';
  return `
    <div>
      <strong>Vision:</strong> ${vm.vision || "Data not available"}
    </div>
    <div class="card-subsection">
      <strong>Mission:</strong> ${vm.mission || "Data not available"}
    </div>
  `;
}

function buildStat(count, source) {
  return `
    <div class="card-stat">${count || "N/A"}</div>
    ${source ? `<div class="card-source">${source}</div>` : ""}
  `;
}

function buildOffices(offices) {
  if (!offices) return '<span class="card-source">Data not available</span>';
  let html = `<div class="card-stat">${offices.count || "N/A"}</div>`;
  if (offices.keyLocations && offices.keyLocations.length > 0) {
    html += `
      <div class="card-subsection">
        <div class="card-subsection-title">Key Locations</div>
        <ul>${offices.keyLocations.map((loc) => `<li>${loc}</li>`).join("")}</ul>
      </div>
    `;
  }
  return html;
}

function buildRevenue(rev) {
  if (!rev) return '<span class="card-source">Data not available</span>';
  return `
    <div class="card-stat">${rev.amount || "N/A"}</div>
    <div style="margin-top: 4px;">
      ${rev.year ? `<strong>Year:</strong> ${rev.year}` : ""}
    </div>
    ${rev.source ? `<div class="card-source">${rev.source}</div>` : ""}
  `;
}

function buildListSection(summary, items) {
  let html = summary ? `<div>${summary}</div>` : "";
  if (items && items.length > 0) {
    html += `
      <div class="card-subsection">
        <ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
    `;
  }
  if (!html) html = '<span class="card-source">Data not available</span>';
  return html;
}

function buildReviews(reviews) {
  if (!reviews) return '<span class="card-source">Data not available</span>';
  let html = "";
  if (reviews.overallRating) {
    html += `<div class="card-stat">${reviews.overallRating}</div>`;
  }
  if (reviews.pros && reviews.pros.length > 0) {
    html += `
      <div class="card-subsection">
        <div class="card-subsection-title">Pros</div>
        <ul>${reviews.pros.map((p) => `<li>${p}</li>`).join("")}</ul>
      </div>
    `;
  }
  if (reviews.cons && reviews.cons.length > 0) {
    html += `
      <div class="card-subsection">
        <div class="card-subsection-title">Cons</div>
        <ul>${reviews.cons.map((c) => `<li>${c}</li>`).join("")}</ul>
      </div>
    `;
  }
  if (reviews.source) {
    html += `<div class="card-source">${reviews.source}</div>`;
  }
  return html || '<span class="card-source">Data not available</span>';
}

function buildPerks(perks) {
  if (!perks) return '<span class="card-source">Data not available</span>';
  let html = "";
  if (perks.highlights) {
    html += `<div><strong>${perks.highlights}</strong></div>`;
  }
  if (perks.perks && perks.perks.length > 0) {
    html += `
      <div class="card-subsection">
        <ul>${perks.perks.map((p) => `<li>${p}</li>`).join("")}</ul>
      </div>
    `;
  }
  return html || '<span class="card-source">Data not available</span>';
}

// ===== Search History =====
function addToHistory(name) {
  searchHistory = searchHistory.filter((h) => h.name !== name);
  searchHistory.unshift({ name, timestamp: Date.now() });
  searchHistory = searchHistory.slice(0, 10);
  localStorage.setItem("researchHistory", JSON.stringify(searchHistory));
  renderHistory();
}

function renderHistory() {
  if (searchHistory.length === 0) {
    historySection.style.display = "none";
    return;
  }

  historySection.style.display = "block";
  historyList.innerHTML = searchHistory
    .map(
      (h) => `
      <li class="history-item" data-name="${h.name}">
        🔍 ${h.name}
      </li>
    `
    )
    .join("");

  historyList.querySelectorAll(".history-item").forEach((item) => {
    item.addEventListener("click", () => {
      companyInput.value = item.dataset.name;
      descriptionInput.value = "";
      performResearch(item.dataset.name, "");
    });
  });
}

// ===== Init =====
renderHistory();

// Sources toggle
document.getElementById("sources-toggle").addEventListener("click", () => {
  document.getElementById("results-sources").classList.toggle("expanded");
});
