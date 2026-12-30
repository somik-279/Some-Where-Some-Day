// Rule-based planner. Sample costs in rupees per person: [return flight, one day].
const COSTS = {
  maldives: [30000, 9000], santorini: [70000, 9000], "swiss-alps": [70000, 12000], banff: [110000, 10000],
  "taj-mahal": [8000, 4000], "great-wall": [45000, 7000], petra: [40000, 9000], colosseum: [60000, 10000],
  "chichen-itza": [130000, 7000], "machu-picchu": [150000, 8000], "christ-redeemer": [140000, 8000],
  paris: [65000, 10000], tokyo: [60000, 7000], kyoto: [65000, 7000], iceland: [100000, 12000],
};
const rupees = (n) => "₹" + n.toLocaleString("en-IN");

function planTrip(places, budget, days, interest) {
  const options = places
    .filter((p) => interest === "All" || p.category === interest)
    .map((p) => ({ name: p.name, total: COSTS[p.id][0] + COSTS[p.id][1] * days }))
    .sort((a, b) => a.total - b.total);
  const affordable = options.filter((o) => o.total <= budget).slice(0, 3);

  if (!affordable.length) {
    return `<p>Nothing fits yet. The cheapest match is ${options[0].name} at about ${rupees(options[0].total)}. Try fewer days or a bigger budget.</p>`;
  }
  const items = affordable
    .map((o) => `<li><strong>${o.name}</strong>: about ${rupees(o.total)}, leaving ${rupees(budget - o.total)}</li>`)
    .join("");
  return `<p>Cheapest trips within your budget:</p><ul>${items}</ul><p>To save more, travel off-season and book flights early.</p>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const byId = (id) => document.getElementById(id);
  byId("interest").innerHTML = ["All", ...new Set(destinations.map((p) => p.category))]
    .map((c) => `<option>${c}</option>`).join("");
  byId("open-planner").addEventListener("click", () => byId("planner").showModal());
  if (location.hash === "#plan") byId("planner").showModal();
  byId("plan-form").addEventListener("submit", (event) => {
    event.preventDefault();
    byId("plan-result").innerHTML = planTrip(destinations, Number(byId("budget").value), Number(byId("days").value), byId("interest").value);
  });
});
