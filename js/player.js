document.querySelectorAll(".custom-player").forEach(player => {
    const audio = player.querySelector("audio");
    const button = player.querySelector(".play-btn");
    const progress = player.querySelector(".progress");
    const current = player.querySelector(".current-time");
    const duration = player.querySelector(".duration");

    function formatTime(seconds) {
        if (!Number.isFinite(seconds)) return "--:--";
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60);
        return `${m}:${String(s).padStart(2, "0")}`;
    }

    button.addEventListener("click", async () => {
        if (audio.paused) {
            try {
                await audio.play();
            } catch {
                alert("Impossibile riprodurre il file audio.");
            }
        } else {
            audio.pause();
        }
    });

    audio.addEventListener("play", () => {
        button.textContent = "❚❚";
        button.setAttribute("aria-label", "Pausa");
    });

    function resetButton() {
        button.textContent = "▶";
        button.setAttribute("aria-label", "Riproduci");
    }

    audio.addEventListener("pause", resetButton);
    audio.addEventListener("ended", resetButton);

    function updateDuration() {
        if (Number.isFinite(audio.duration)) {
            progress.max = audio.duration;
            duration.textContent = formatTime(audio.duration);
        }
    }

    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("durationchange", updateDuration);
    updateDuration();

    audio.addEventListener("timeupdate", () => {
        progress.value = audio.currentTime;
        current.textContent = formatTime(audio.currentTime);
    });

    progress.addEventListener("input", () => {
        if (Number.isFinite(audio.duration)) {
            audio.currentTime = Number(progress.value);
        }
    });
});