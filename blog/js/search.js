const params = new URLSearchParams(window.location.search);
const query = (params.get("query") || "").trim().toLowerCase();
const title = document.getElementById("search-title");
const cards = document.querySelectorAll(".home-article");
const noResults = document.getElementById("no-results");
let visible = 0;

if (query) {
  title.textContent = `Search Results for "${query}"`;
  cards.forEach(card => {
    const text = `${card.dataset.title || ""} ${card.dataset.author || ""} ${card.textContent}`.toLowerCase();
    const match = text.includes(query);
    card.style.display = match ? "flex" : "none";
    if (match) visible++;
  });
} else {
  title.textContent = "All Articles";
  visible = cards.length;
}

if (noResults) {
  noResults.hidden = visible !== 0;
}
