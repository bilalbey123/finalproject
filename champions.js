

const grid = document.getElementById("championGrid");
const searchInput = document.querySelector(".search-input");


function renderChampions(list) {
  grid.innerHTML = "";

  list.forEach(champ => {
    const card = document.createElement("a");
    card.className = "champion-card";
    card.href = `champion.html?name=${encodeURIComponent(champ.name)}`;

    card.innerHTML = `
      <img src="images/champions/${champ.file}" alt="${champ.name}">
      <span class="champion-name">${champ.name}</span>
    `;

    grid.appendChild(card);
  });
}

renderChampions(champions);



const roleFilter = document.getElementById("roleFilter");
const difficultyFilter = document.getElementById("difficultyFilter");

function applyFilters() {
  const q = searchInput.value.toLowerCase().trim();
  const role = roleFilter.value;
  const difficulty = difficultyFilter.value;

  const filtered = champions.filter(c => {
    const matchName = c.name.toLowerCase().includes(q);

    const matchRole =
      role === "" || (c.role && c.role.includes(role));

    const matchDifficulty =
      difficulty === "" || c.difficulty === difficulty;

    return matchName && matchRole && matchDifficulty;
  });

  renderChampions(filtered);
}

searchInput.addEventListener("input", applyFilters);
roleFilter.addEventListener("change", applyFilters);
difficultyFilter.addEventListener("change", applyFilters);