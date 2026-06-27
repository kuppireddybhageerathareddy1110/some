const audio = document.getElementById("audioPlayer");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const playlistEl = document.getElementById("playlist");

let songs = [];
let currentSongIndex = 0;
let trendingSongs = [];

// ✅ Load Trending Songs (default on Home)
async function loadTrendingSongs() {
  let url = `https://itunes.apple.com/search?term=top&entity=musicTrack&limit=12`;
  let data = await fetch(url).then(res => res.json());

  trendingSongs = data.results.map(track => ({
    name: `${track.trackName} - ${track.artistName}`,
    file: track.previewUrl,
    image: track.artworkUrl100,
    artistName: track.artistName
  }));

  songs = trendingSongs;
  document.getElementById("sectionTitle").textContent = "🔥 Top Trending Songs";
  loadPlaylist(songs);
  loadTopArtists();
}

// ✅ Load Playlist
function loadPlaylist(list) {
  playlistEl.innerHTML = "";

  list.forEach((song, index) => {
    const li = document.createElement("li");

    const left = document.createElement("div");
    left.style.display = "flex";
    left.style.alignItems = "center";
    left.style.gap = "10px";

    const img = document.createElement("img");
    img.src = song.image;
    img.alt = song.name;

    const text = document.createElement("div");
    text.innerHTML = `<strong>${song.name}</strong>`;

    left.appendChild(img);
    left.appendChild(text);

    // Download button
    const downloadBtn = document.createElement("a");
    downloadBtn.textContent = "⬇️";
    downloadBtn.href = song.file;
    downloadBtn.download = song.name + ".m4a";
    downloadBtn.style.textDecoration = "none";
    downloadBtn.style.fontSize = "18px";

    li.appendChild(left);
    li.appendChild(downloadBtn);

    li.addEventListener("click", () => playSong(index, list));
    playlistEl.appendChild(li);
  });
}

// ✅ Play Song
function playSong(index, list = songs) {
  currentSongIndex = index;
  songs = list;
  audio.src = songs[index].file;
  audio.play();
}

// ✅ Next & Prev
nextBtn.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  playSong(currentSongIndex);
});
prevBtn.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  playSong(currentSongIndex);
});

// ✅ Search Songs
async function searchSong() {
  const query = document.getElementById("searchInput").value.trim();
  if (!query) return;

  let url = `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=musicTrack&limit=12`;
  let data = await fetch(url).then(res => res.json());

  if (data.results.length > 0) {
    songs = data.results.map(track => ({
      name: `${track.trackName} - ${track.artistName}`,
      file: track.previewUrl,
      image: track.artworkUrl100,
      artistName: track.artistName
    }));
    document.getElementById("sectionTitle").textContent = "🎵 Search Results";
    document.getElementById("artistTitle").style.display = "none";
    loadPlaylist(songs);
  } else {
    playlistEl.innerHTML = "<li style='color:red;'>No results found ❌</li>";
  }
}

// ✅ Load Top Artists
async function loadTopArtists() {
  const artistSet = new Set();
  trendingSongs.forEach(song => {
    if (song.artistName) artistSet.add(song.artistName);
  });

  const artists = Array.from(artistSet).slice(0, 8);
  const container = document.getElementById("topArtists");
  container.innerHTML = "";
  document.getElementById("artistTitle").style.display = "block";

  for (let artist of artists) {
    let url = `https://itunes.apple.com/search?term=${encodeURIComponent(artist)}&entity=musicTrack&limit=1`;
    let data = await fetch(url).then(res => res.json());

    let artistImage = data.results.length > 0
      ? data.results[0].artworkUrl100.replace("100x100", "300x300")
      : "";

    const div = document.createElement("div");
    div.className = "artist-card";

    const img = document.createElement("img");
    img.src = artistImage;
    img.alt = artist;

    const name = document.createElement("strong");
    name.textContent = artist;

    div.appendChild(img);
    div.appendChild(name);
    container.appendChild(div);
  }
}

// ✅ Auth Functions
function showSignup() {
  document.getElementById("loginBox").style.display = "none";
  document.getElementById("signupBox").style.display = "block";
}
function showLogin() {
  document.getElementById("signupBox").style.display = "none";
  document.getElementById("loginBox").style.display = "block";
}

function signup() {
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;
  if (!email || !password) {
    alert("Please fill all fields");
    return;
  }
  localStorage.setItem("user", JSON.stringify({ email, password }));
  alert("Signup successful! Please login.");
  showLogin();
}

function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const user = JSON.parse(localStorage.getItem("user"));

  if (user && user.email === email && user.password === password) {
    document.getElementById("authSection").style.display = "none";
    document.getElementById("appSection").style.display = "block";
    loadTrendingSongs();
  } else {
    alert("Invalid email or password");
  }
}

function logout() {
  document.getElementById("appSection").style.display = "none";
  document.getElementById("authSection").style.display = "flex";
  showLogin();
}

// ✅ Navigation
function showHome() {
  loadTrendingSongs();
  document.getElementById("searchBar").style.display = "none";
  document.getElementById("artistTitle").style.display = "block";
}
function toggleSearch() {
  document.getElementById("searchBar").style.display = "block";
  document.getElementById("sectionTitle").textContent = "🎵 Search Results";
  playlistEl.innerHTML = "";
  document.getElementById("topArtists").innerHTML = "";
  document.getElementById("artistTitle").style.display = "none";
}
