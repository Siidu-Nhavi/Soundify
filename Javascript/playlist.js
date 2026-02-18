import { songs } from "./data.js";

export function displayPlaylist(onSelect) {
    const list = document.getElementById("song-list");
    list.innerHTML = "";

    songs.forEach((song, index) => {
        const li = document.createElement("li");
        li.classList.add("song-item");

        li.innerHTML = `
            <img src="${song.cover}">
            <div class="song-item-info">
                <h4>${song.title}</h4>
                <p>${song.artist}</p>
            </div>
        `;

        li.addEventListener("click", () => onSelect(index));
        list.appendChild(li);
    });
}

export function highlightSong(index) {
    document.querySelectorAll(".song-item")
        .forEach((item, i) =>
            item.classList.toggle("playing", i === index)
        );
}
