const container = document.getElementById("player-profile");
const id = new URLSearchParams(window.location.search).get("id");

fetch("data/players.json")
  .then(res => res.json())
  .then(players => {

    const player = players.find(p => p.id == id);

    if (!player) {
      container.innerHTML = "<h2>Player not found</h2>";
      return;
    }

    container.innerHTML = `
      <div class="player-card">

        <img src="images/${player.image}" alt="${player.player}" class="player-img"/>

        <h1>${player.player}</h1>

        <div class="player-info">

          <p><b>Position:</b> ${player.position}</p>
          <p><b>Age:</b> ${player.age}</p>
          <p><b>Nationality:</b> ${player.nationality}</p>

          <p><b>Height:</b> ${player.height}</p>
          <p><b>Weight:</b> ${player.weight}</p>
          <p><b>Birthplace:</b> ${player.birthplace}</p>

          <p><b>Appearances:</b> ${player.appearances}</p>
          <p><b>Goals:</b> ${player.goals}</p>
          <p><b>Assists:</b> ${player.assists}</p>
          <p><b>Clean Sheets:</b> ${player.clean_sheets}</p>
          <p><b>Saves:</b> ${player.saves}</p>

          <p><b>Club Since:</b> ${player.club_since}</p>
          <p><b>Previous Clubs:</b> ${player.previous_clubs}</p>

          <p><b>Rating:</b> ⭐ ${player.rating}</p>

        </div>

      </div>
    `;
  })
  .catch(err => {
    console.error(err);
    container.innerHTML = "<h2>Error loading player data</h2>";
  });