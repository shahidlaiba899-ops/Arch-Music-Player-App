const songs = [
  { title: "Midnight Vibes", genre: "Pop", src: "assets/music/song1.mp3" },
  { title: "Electric Storm", genre: "Rock", src: "assets/music/song2.mp3" },
  { title: "Golden Horizon", genre: "Pop", src: "assets/music/song3.mp3" },
  { title: "Urban Pulse", genre: "Rock", src: "assets/music/song4.mp3" },
  { title: "Ocean Beats", genre: "Pop", src: "assets/music/song5.mp3" }
];

const audio = document.getElementById("audio");
const playlist = document.getElementById("playlist");
const search = document.getElementById("search");
const category = document.getElementById("category");
const progress = document.getElementById("progress");

let currentIndex = 0;
let isPlaying = false;
let filteredSongs = [...songs];

function loadPlaylist(list) {
  playlist.innerHTML = "";

  list.forEach((song, index) => {
    const li = document.createElement("li");
    li.textContent = song.title;

    if (index === currentIndex) {
      li.classList.add("active");
    }

    li.onclick = () => {
      currentIndex = index;
      playSong();
    };

    playlist.appendChild(li);
  });

  document.getElementById("songCount").textContent =
    "Total Songs: " + list.length;
}

function playSong() {
  audio.src = filteredSongs[currentIndex].src;
  audio.play();
  isPlaying = true;

  document.getElementById("nowPlaying").textContent =
    "Now Playing: " + filteredSongs[currentIndex].title;

  document.getElementById("playBtn").textContent = "⏸";

  loadPlaylist(filteredSongs);
}

function playPause() {
  const btn = document.getElementById("playBtn");

  if (!audio.src) return;

  if (isPlaying) {
    audio.pause();
    btn.textContent = "▶";
  } else {
    audio.play();
    btn.textContent = "⏸";
  }

  isPlaying = !isPlaying;
}

function nextSong() {
  currentIndex = (currentIndex + 1) % filteredSongs.length;
  playSong();
}

function prevSong() {
  currentIndex =
    (currentIndex - 1 + filteredSongs.length) % filteredSongs.length;
  playSong();
}

function setVolume(value) {
  audio.volume = value;
}

search.addEventListener("input", () => {
  const value = search.value.toLowerCase().trim();

  filteredSongs = songs.filter(song =>
    song.title.toLowerCase().includes(value) ||
    song.genre.toLowerCase().includes(value)
  );

  currentIndex = 0;
  loadPlaylist(filteredSongs);
});

category.addEventListener("change", () => {
  if (category.value === "all") {
    filteredSongs = [...songs];
  } else {
    filteredSongs = songs.filter(
      song => song.genre === category.value
    );
  }

  currentIndex = 0;
  loadPlaylist(filteredSongs);
});

audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100 || 0;
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

audio.addEventListener("ended", nextSong);

loadPlaylist(filteredSongs);
