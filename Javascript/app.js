import { displayPlaylist } from "./playlist.js";
import {
    loadSong,
    togglePlayPause,
    nextSong,
    prevSong
} from "./player.js";

document.addEventListener("DOMContentLoaded", () => {

    const playBtn = document.getElementById("play");
    const nextBtn = document.getElementById("next");
    const prevBtn = document.getElementById("prev");

    const queueBtn = document.getElementById("queue-btn");
    const songListContainer =
        document.querySelector(".song-list-container");

    playBtn.addEventListener("click", togglePlayPause);
    nextBtn.addEventListener("click", nextSong);
    prevBtn.addEventListener("click", prevSong);

    queueBtn.addEventListener("click", () => {
        songListContainer.classList.toggle("show");
    });

    displayPlaylist(loadSong);
    loadSong(0);
});
