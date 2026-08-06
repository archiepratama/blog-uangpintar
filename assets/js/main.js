// Menu mobile
function toggleMenu(btn) {
  btn.classList.toggle("open");
  document.querySelector(".nav-links").classList.toggle("open");
}

// Filter kategori artikel
let currentFilter = "semua";

function setFilter(btn) {
  currentFilter = btn.dataset.filter;
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  filterPosts();
}

// Pencarian + filter
function filterPosts() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const cards = document.querySelectorAll(".post-card");
  let visible = 0;

  cards.forEach((card) => {
    const cat = card.dataset.category;
    const text = card.textContent.toLowerCase();
    const matchFilter = currentFilter === "semua" || cat === currentFilter;
    const matchQuery = text.includes(query);
    const show = matchFilter && matchQuery;
    card.classList.toggle("hidden", !show);
    if (show) visible++;
  });

  document.getElementById("noResult").classList.toggle("hidden", visible > 0);
}

// Header nav menutup saat link diklik di mobile
document.querySelectorAll(".nav-links a").forEach((a) =>
  a.addEventListener("click", () => {
    document.querySelector(".nav-links").classList.remove("open");
    const btn = document.querySelector(".nav-toggle");
    if (btn) btn.classList.remove("open");
  })
);
