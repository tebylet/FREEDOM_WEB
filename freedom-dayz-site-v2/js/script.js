const sliderConfigs = [
  { className: "mySlides", index: 0 },
  { className: "mySlides2", index: 0 },
  { className: "mySlides3", index: 0 },
  { className: "mySlides4", index: 0 }
];

function showSlides(config) {
  const slides = document.getElementsByClassName(config.className);
  if (!slides.length) return;

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  config.index++;
  if (config.index > slides.length) config.index = 1;
  slides[config.index - 1].style.display = "block";

  setTimeout(() => showSlides(config), 2300);
}

function createServerFallback(slot, serverId) {
  const fallback = document.createElement("div");
  fallback.classList.add("server-card");
  fallback.innerHTML = `
    <p>
      Сервер BattleMetrics ID: ${serverId}<br>
      Онлайн: данные временно недоступны<br>
      <span class="server-status server-status--offline">API error</span>
    </p>
  `;
  slot.appendChild(fallback);
}

function loadServers() {
  const serverIds = [21210645, 23143524, 22140517, 24799305];

  serverIds.forEach((serverId, index) => {
    const slot = document.getElementById(`server${index + 1}`);
    if (!slot) return;

    fetch(`https://api.battlemetrics.com/servers/${serverId}`)
      .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then(data => {
        const attributes = data.data.attributes;
        const players = attributes.players;
        const maxPlayers = attributes.maxPlayers || "?";
        const status = attributes.status;
        const serverName = attributes.name;

        const serverCard = document.createElement("div");
        serverCard.classList.add("server-card");
        serverCard.innerHTML = `
          <p>
            ${serverName}<br>
            Онлайн: ${players}/${maxPlayers}<br>
            <span class="server-status ${status !== "online" ? "server-status--offline" : ""}">${status}</span>
          </p>
        `;
        slot.appendChild(serverCard);
      })
      .catch(error => {
        console.error(`Ошибка при получении данных для сервера ${serverId}:`, error);
        createServerFallback(slot, serverId);
      });
  });
}

function initMenu() {
  const burger = document.querySelector(".burger");
  const nav = document.querySelector(".nav");
  if (!burger || !nav) return;

  burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", burger.classList.contains("active"));
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      burger.classList.remove("active");
      nav.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  sliderConfigs.forEach(config => showSlides(config));
  loadServers();
  initMenu();
});
