const albums = [
  {
    title: "Chill Vibes",
    image: "assets/images/album1.jpg",
  },
  {
    title: "Workout Hits",
    image: "assets/images/album2.jpg",
  },
  {
    title: "Top 50 India",
    image: "assets/images/album3.jpg",
  },
];

const albumsGrid = document.getElementById("albums-grid");
const nowPlaying = document.getElementById("now-playing");
const footerToggle = document.getElementById("play-toggle");

let currentPlaying = null;
let isPlaying = false;

// Generate Album Cards
albums.forEach((album) => {
  const card = document.createElement("div");
  card.classList.add("album-card");

  card.innerHTML = `
    <img src="${album.image}" alt="${album.title}" />
    <h3>${album.title}</h3>
    <button class="play-btn">▶️</button>
  `;

  const btn = card.querySelector(".play-btn");

  btn.addEventListener("click", () => {
    nowPlaying.textContent = album.title;
    footerToggle.textContent = "⏸️";
    isPlaying = true;
    currentPlaying = album.title;
  });

  albumsGrid.appendChild(card);
});

// Footer toggle play/pause
footerToggle.addEventListener("click", () => {
  if (!currentPlaying) return;
  isPlaying = !isPlaying;
  footerToggle.textContent = isPlaying ? "⏸️" : "▶️";
});
