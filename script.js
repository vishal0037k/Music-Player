// Song List
const songs = [
  { title: "Umbrella", artist: "Diljit Dosanjh", src: "./music/song1.mp3", cover: "./images/thumbnail1.jpg", artistPhoto: "./images/diljit.jpg" },
  { title: "Underground", artist: "Dhanda Nyoliwala", src: "./music/song2.mp3", cover: "./images/thumbnail2.jpg", artistPhoto: "./images/dhanda.jpg" },
  { title: "Umbrella", artist: "Diljit Dosanjh", src: "./music/song1.mp3", cover: "./images/thumbnail1.jpg", artistPhoto: "./images/diljit.jpg" },
  { title: "Underground", artist: "Dhanda Nyoliwala", src: "./music/song2.mp3", cover: "./images/thumbnail2.jpg", artistPhoto: "./images/dhanda.jpg" },
  { title: "Umbrella", artist: "Diljit Dosanjh", src: "./music/song1.mp3", cover: "./images/thumbnail1.jpg", artistPhoto: "./images/diljit.jpg" },
  { title: "Underground", artist: "Dhanda Nyoliwala", src: "./music/song2.mp3", cover: "./images/thumbnail2.jpg", artistPhoto: "./images/dhanda.jpg" },
  { title: "Umbrella", artist: "Diljit Dosanjh", src: "./music/song1.mp3", cover: "./images/thumbnail1.jpg", artistPhoto: "./images/diljit.jpg" },
  { title: "Underground", artist: "Dhanda Nyoliwala", src: "./music/song2.mp3", cover: "./images/thumbnail2.jpg", artistPhoto: "./images/dhanda.jpg" },
  { title: "Umbrella", artist: "Diljit Dosanjh", src: "./music/song1.mp3", cover: "./images/thumbnail1.jpg", artistPhoto: "./images/diljit.jpg" },
  { title: "Underground", artist: "Dhanda Nyoliwala", src: "./music/song2.mp3", cover: "./images/thumbnail2.jpg", artistPhoto: "./images/dhanda.jpg" },
];

// Elements
let currentSong = 0;
const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const pauseBtn = document.getElementById("pause");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const volUp = document.getElementById("vol-up");
const volDown = document.getElementById("vol-down");
const title = document.getElementById("song-title");
const artist = document.getElementById("artist-name");
const cover = document.getElementById("album-cover");
const artistPhoto = document.getElementById("artist-photo");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const songList = document.getElementById("song-list");

// Load Song Function
function loadSong(index) {
  const song = songs[index];
  title.textContent = song.title;
  artist.textContent = "Artist: " + song.artist;
  cover.src = song.cover;
  artistPhoto.src = song.artistPhoto;
  audio.src = song.src;
}

// Format time (mm:ss)
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

// Load initial song
loadSong(currentSong);

// Play/Pause/Next/Prev
playBtn.addEventListener("click", () => audio.play());
pauseBtn.addEventListener("click", () => audio.pause());

nextBtn.addEventListener("click", () => {
  currentSong = (currentSong + 1) % songs.length;
  loadSong(currentSong);
  audio.play();
});

prevBtn.addEventListener("click", () => {
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  loadSong(currentSong);
  audio.play();
});

// Progress Bar
audio.addEventListener("timeupdate", () => {
  const progressPercent = (audio.currentTime / audio.duration) * 100;
  progress.value = progressPercent || 0;

  currentTimeEl.textContent = formatTime(audio.currentTime);
  durationEl.textContent = formatTime(audio.duration || 0);
});

// Seek Song
progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

// Volume Controls
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

volUp.addEventListener("click", () => {
  audio.volume = Math.min(audio.volume + 0.1, 1);
  volume.value = audio.volume.toFixed(2);
});

volDown.addEventListener("click", () => {
  audio.volume = Math.max(audio.volume - 0.1, 0);
  volume.value = audio.volume.toFixed(2);
});

// Playlist Table
songs.forEach((song, index) => {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${index + 1}</td>
    <td>${song.title}</td>
    <td>${song.artist}</td>
  `;
  row.addEventListener("click", () => {
    currentSong = index;
    loadSong(currentSong);
    audio.play();
  });
  songList.appendChild(row);
});
