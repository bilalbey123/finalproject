const params = new URLSearchParams(window.location.search);
const nameParam = params.get("name");

const container = document.getElementById("championDetail");

if (!nameParam) {
  container.innerHTML = `<p style="color:white">Champion not found.</p>`;
} else {
  const key = nameParam.toLowerCase().trim();
  const champ = champions.find(c => c.name.toLowerCase() === key);

  if (!champ) {
    container.innerHTML = `<p style="color:white">Champion not found.</p>`;
  } else {
    container.innerHTML = `
      <h1 class="detail-title">${champ.name}</h1>

      <img
        src="images/champions/${champ.file}"
        alt="${champ.name}"
        class="detail-image"
      >

      <div class="detail-info">
        <p><strong>Role:</strong> ${champ.role || "No data yet"}</p>
        <p><strong>Difficulty:</strong> ${champ.difficulty || "No data yet"}</p>
        <p><strong>Arena Tip:</strong> ${champ.arenaTip || "No data yet"}</p>
      </div>

    `;
  }
}