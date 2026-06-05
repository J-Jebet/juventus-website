window.onload = () => {

    fetch('data/players.json')
        .then(res => res.json())
        .then(data => {

            const playersDiv = document.getElementById('players');
            playersDiv.className = "players-grid";

            data.forEach(player => {

                const card = document.createElement("div");
                card.className = "player-card";

                card.innerHTML = `
                    <div class="rating-badge">${player.rating}</div>

                    <img src="images/${player.image}" alt="${player.player}">

                    <h3>${player.player}</h3>

                    <p class="position">${player.position}</p>

                    <div class="stats">
                        <span>Age: ${player.age}</span>
                        <span>Apps: ${player.appearances}</span>
                        <span>Goals: ${player.goals}</span>
                    </div>
                `;

                card.onclick = () => {
                    window.location = "player.html?id=" + player.id;
                };

                playersDiv.appendChild(card);
            });

        })
        .catch(err => console.log(err));
};