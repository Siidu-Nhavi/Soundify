export function updateSongUI(song) {
    document.querySelector('.album-art').src = song.cover;
    document.querySelector('.album-title').textContent = song.title;
    document.querySelector('.album-artist').textContent = song.artist;
}

export function updatePlayIcon(isPlaying) {
    const playBtn = document.getElementById("play");

    playBtn.src = isPlaying
        ? "./assets/icons/icon_pause.png"
        : "./assets/icons/icon_play.png";
}
