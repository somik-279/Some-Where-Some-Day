// Sample data: add a new object here to add a destination.
const destinations = [
  { id: "maldives", name: "Maldives", country: "Maldives", category: "Beach", photo: "1514282401047-d79a71a590e8", text: "Clear lagoons, coral reefs and villas over the water." },
  { id: "santorini", name: "Santorini", country: "Greece", category: "Beach", photo: "1570077188670-e3a8d69ac5ff", text: "White houses on volcanic cliffs above the Aegean Sea." },
  { id: "swiss-alps", name: "Swiss Alps", country: "Switzerland", category: "Mountain", photo: "1506905925346-21bda4d32df4", text: "Snowy peaks, mountain railways and long hiking trails." },
  { id: "banff", name: "Banff", country: "Canada", category: "Mountain", photo: "1503614472-8c93d56e92ce", text: "Turquoise lakes surrounded by the Rocky Mountains." },
  { id: "paris", name: "Paris", country: "France", category: "City", photo: "1502602898657-3e91760cbb34", text: "Riverside walks, museums and corner cafés." },
  { id: "tokyo", name: "Tokyo", country: "Japan", category: "City", photo: "1540959733332-eab4deabeeaf", text: "Bright streets, quiet shrines and wonderful food." },
  { id: "kyoto", name: "Kyoto", country: "Japan", category: "City", photo: "1493976040374-85c8e12f0c0e", text: "Old temples, wooden lanes and seasonal gardens." },
  { id: "iceland", name: "Iceland", country: "Iceland", category: "Nature", photo: "1531366936337-7c912a4589a7", text: "Waterfalls, glaciers and winter northern lights." },
  { id: "taj-mahal", name: "Taj Mahal", country: "India", category: "Wonder", photo: "1564507592333-c60657eea523", text: "A white marble mausoleum beside the Yamuna in Agra." },
  { id: "great-wall", name: "Great Wall of China", country: "China", category: "Wonder", photo: "1508804185872-d7badad00f7d", text: "Ancient walls winding across mountain ridges." },
  { id: "petra", name: "Petra", country: "Jordan", category: "Wonder", photo: "1579606032821-4e6161c81bd3", text: "A city carved into rose-coloured rock." },
  { id: "colosseum", name: "Colosseum", country: "Italy", category: "Wonder", photo: "1552832230-c0197dd311b5", text: "The great amphitheatre of ancient Rome." },
  { id: "chichen-itza", name: "Chichén Itzá", country: "Mexico", category: "Wonder", photo: "1518638150340-f706e86654de", text: "Maya ruins crowned by a stepped pyramid." },
  { id: "machu-picchu", name: "Machu Picchu", country: "Peru", category: "Wonder", photo: "1587595431973-160d0d94add1", text: "An Inca citadel high in the Andes." },
  { id: "christ-redeemer", name: "Christ the Redeemer", country: "Brazil", category: "Wonder", photo: "1483729558449-99ef09a8c325", text: "A giant statue overlooking Rio de Janeiro." },
];

const STORAGE_KEY = "somewhere-someday-wishlist";
const $ = (id) => document.getElementById(id);
let activeCategory = "All";
const VISITED_KEY = "somewhere-someday-visited";
let wishlist = loadList(STORAGE_KEY);
let visited = loadList(VISITED_KEY);

// Demo data: add the seven wonders to the wishlist once, on the first visit.
try {
  if (!localStorage.getItem("somewhere-someday-demo")) {
    const wonders = destinations.filter((p) => p.category === "Wonder" && !visited.includes(p.id)).map((p) => p.id);
    wishlist = [...new Set([...wishlist, ...wonders])];
    saveLists();
    localStorage.setItem("somewhere-someday-demo", "done");
  }
} catch {
  // Storage is blocked: skip the demo data.
}

function loadList(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveLists() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist));
    localStorage.setItem(VISITED_KEY, JSON.stringify(visited));
  } catch {
    // Storage is blocked: the list still works until the page is closed.
  }
}

function cardHTML(place) {
  const saved = wishlist.includes(place.id);
  const been = visited.includes(place.id);
  return `
    <article class="card">
      <img src="https://images.unsplash.com/photo-${place.photo}?w=600&q=75" alt="${place.name}, ${place.country}" loading="lazy">
      <div>
        <h3>${place.name}</h3>
        <small>${place.country}, ${place.category}</small>
        <p>${place.text}</p>
        <button data-action="wish" data-id="${place.id}" aria-pressed="${saved}">${saved ? "Remove from wishlist" : "Add to wishlist"}</button>
        <button data-action="visit" data-id="${place.id}" aria-pressed="${been}">${been ? "Visited ✓ (undo)" : "Mark visited"}</button>
      </div>
    </article>`;
}

// Fill a grid if this page has it.
function fill(gridId, list, emptyId) {
  if (!$(gridId)) return;
  $(gridId).innerHTML = list.map(cardHTML).join("");
  $(emptyId).hidden = list.length > 0;
}

function render() {
  const saved = destinations.filter((p) => wishlist.includes(p.id));
  const done = destinations.filter((p) => visited.includes(p.id));
  fill("saved-grid", saved, "no-saved");
  fill("visited-grid", done, "no-visited");
  fill("suggest-grid", destinations.filter((p) => !wishlist.includes(p.id) && !visited.includes(p.id)).slice(0, 4), "no-suggest");
  $("count").textContent = saved.length;
  $("visited-count").textContent = done.length;

  if (!$("grid")) return;
  const query = $("search").value.trim().toLowerCase();
  const visible = destinations.filter((p) =>
    p.name.toLowerCase().includes(query) &&
    (activeCategory === "All" || p.category === activeCategory));
  if ($("sort").value === "az") visible.sort((x, y) => x.name.localeCompare(y.name));
  fill("grid", visible, "no-results");
}

function renderFilters() {
  const categories = ["All", ...new Set(destinations.map((p) => p.category))];
  $("filters").innerHTML = categories
    .map((c) => `<button data-category="${c}" aria-pressed="${c === activeCategory}">${c}</button>`)
    .join("");
}

$("search")?.addEventListener("input", render);
$("sort")?.addEventListener("change", render);

document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const { id, category, action } = button.dataset;
  const toggle = (list) => list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

  if (category) {
    activeCategory = category;
    renderFilters();
    $("filters").querySelector(`[data-category="${category}"]`).focus();
  }
  if (action === "wish") wishlist = toggle(wishlist);
  if (action === "visit") {
    visited = toggle(visited);
    // A place you have been to leaves the wishlist.
    if (visited.includes(id)) wishlist = wishlist.filter((x) => x !== id);
  }
  if (id) saveLists();
  render();
});

if ($("filters")) renderFilters();
render();
