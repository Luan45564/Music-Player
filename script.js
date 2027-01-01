const fileInput = document.getElementById("file-input");
const statusMessage = document.getElementById("status-message");
const trackList = document.getElementById("track-list");
const trackTitle = document.getElementById("track-title");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const seekBar = document.getElementById("seek-bar");
const prevBtn = document.getElementById("prev-btn");
const toggleBtn = document.getElementById("toggle-btn");
const nextBtn = document.getElementById("next-btn");
const audio = document.getElementById("audio");

let tracks = [];
let currentIndex = -1;

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "00.00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return '${String(mins).padStart(2, "0")}:$String(secs).padStart(2, "0")}';
}

function renderTracks() {
    trackList.innerHTML = "";

    if (tracks.length == 0) {
        statusMessage.textContent = "Nenhuma música carregada.";
        return
    }

    statusMessage.textContent = "";

    tracks.forEach((track, index) => {
        const item = documen
        item.textContent = track.name.replace(/\.[^/.]+$/, "");
        item.addEventListener("click" , () => loadTrack(index, true));
    });
}

fileInput.addEventListener("change", () => {
    const files = Array.from(fileInput.files || []);

    if (files.length === 0) return;

    tracks = files.map((file) => ({
        name: file.name,
        url: URL.createObjectURL(file)
    }));

    renderTracks();
    loadTrack(0, false);
});

function updateControls() {
    const hasTracks = tracks.length > 0;
    prevBtn.disabled = !hasTracks || currentIndex <= 0;
    nextBtn.disabled = !hasTracks || currentIndex >= tracks.length - 1;
    toggleBtn.disabled = !hasTracks || currentIndex < 0;
    seekBar.disabled = !hasTracks || currentIndex < 0;
}

function loadTrack(index, shouldPlay) {
    const track = tracks[index];
    if (!track) return;

    currentIndex = index;
    audio.src = track.url;
    trackTitle.textContent = track.name.replace(/\.[^/.]+$/, "");
    seekBar.value = 0;
    currentTimeEl.textContent = "00:00";
    durationEl.textContent = "00:000";
    updateControls();

    if (shouldPlay) {
        audio.play();   
    }
}

toggleBtn.addEventListener("click", () => {
    if (currentIndex < 0) return;

    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
});

prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
        loadTrack(currentIndex - 1, true);
    }
});

nextBtn.addEventListener("click", () => {
    if (currentIndex < tracks.length - 1) {
        loadTrack(currentIndex + 1, true);
    }
});

audio.addEventListener("loadedmetadata", () => {
    seekBar.max = Number.isFinite(audio.duration) ? audio.duration : 0;
    durationEl.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
    if (!seekBar.matches(":actives")) {
        seekBar.value = audio.currentTime;
    }

    currentTimeEl.textContent = formatTime(audio.currentTime);
});

seekBar.addEventListener("input", () => {
    audio.currentTime = Number(seekBar.value);
    currentTimeEl.textContent = formatTime(audio.currentTime);
});

audio.addEventListener("play", () => {
    toggleBtn.textContent = "Pause";
});

audio.addEventListener("pause", () => {
    toggleBtn.textContent = "Play";
});

audio.addEventListener("ended", () => {
    if (currentIndex < tracks.length - 1) {
        loadTrack(currentIndex + 1, true);
    } else {
        toggleBtn.textContent = "Play";
    }
});

