// Notices page: loads notices.json, hides expired ones, filters by category (Module 2)

const badgeColors = {
  "Exams": "bg-danger",
  "Admissions": "bg-primary",
  "Fees": "bg-warning text-dark",
  "Events": "bg-success",
  "Library": "bg-info text-dark"
};

const noticeList = document.getElementById("noticeList");
const filterBar = document.getElementById("filterBar");
const noticeMessage = document.getElementById("noticeMessage");

let activeNotices = [];

// A notice is active until the end of its expiry day
function isActive(notice) {
  return new Date(notice.expiry + "T23:59:59") >= new Date();
}

function formatDate(text) {
  return new Date(text).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function showNotices(category) {
  const list = category === "All" ? activeNotices : activeNotices.filter(function (n) { return n.category === category; });
  noticeList.innerHTML = "";

  list.forEach(function (n) {
    const col = document.createElement("div");
    col.className = "col-md-6 col-lg-4";
    col.innerHTML =
      '<div class="card h-100 notice-card"><div class="card-body">' +
      '<span class="badge ' + (badgeColors[n.category] || "bg-secondary") + ' mb-2">' + n.category + "</span>" +
      '<h3 class="h5 card-title">' + n.title + "</h3>" +
      '<p class="card-text">' + n.description + "</p></div>" +
      '<div class="card-footer small text-muted">Posted ' + formatDate(n.date) + " | Valid until " + formatDate(n.expiry) + "</div></div>";
    noticeList.appendChild(col);
  });

  noticeMessage.classList.toggle("d-none", list.length > 0);
}

function buildFilters() {
  const categories = ["All"].concat([...new Set(activeNotices.map(function (n) { return n.category; }))]);
  filterBar.innerHTML = "";

  categories.forEach(function (name) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-outline-primary filter-btn" + (name === "All" ? " active" : "");
    btn.textContent = name;
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      showNotices(name);
    });
    filterBar.appendChild(btn);
  });
}

fetch("../data/notices.json")
  .then(function (response) { return response.json(); })
  .then(function (data) {
    activeNotices = data.filter(isActive).sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
    buildFilters();
    showNotices("All");
  })
  .catch(function () {
    noticeMessage.textContent = "Notices could not be loaded. Open the site with Live Server or GitHub Pages.";
    noticeMessage.classList.remove("d-none");
  });
