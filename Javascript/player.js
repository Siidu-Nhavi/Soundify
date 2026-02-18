import { songs } from "./data.js";
import { updateSongUI, updatePlayIcon } from "./ui.js";
import { highlightSong } from "./playlist.js";
import { formatTime } from "./utils.js";

const audio = document.getElementById("audio");

let currentSongIndex = 0;
let isPlaying = false;

export function loadSong(index) {
    currentSongIndex = index;
    const song = songs[index];

    audio.src = song.path;
    updateSongUI(song);
    highlightSong(index);
}

export function playSong() {
    audio.play();
    isPlaying = true;
    updatePlayIcon(true);
}

export function pauseSong() {
    audio.pause();
    isPlaying = false;
    updatePlayIcon(false);
}

export function togglePlayPause() {
    isPlaying ? pauseSong() : playSong();
}

export function nextSong() {
    currentSongIndex =
        (currentSongIndex + 1) % songs.length;
    loadSong(currentSongIndex);
    playSong();
}

export function prevSong() {
    currentSongIndex =
        (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(currentSongIndex);
    playSong();
}

/* Progress */
audio.addEventListener("timeupdate", () => {
    const progress = document.querySelector(".progress-bar");
    progress.value =
        (audio.currentTime / audio.duration) * 100 || 0;

    document.querySelector(".current-time").textContent =
        formatTime(audio.currentTime);
});

audio.addEventListener("loadedmetadata", () => {
    document.querySelector(".end-time").textContent =
        formatTime(audio.duration);
});

audio.addEventListener("ended", nextSong);
