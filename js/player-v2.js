/* Player dell'archivio sonoro italiano. Nessuna libreria esterna.
   I brani vengono caricati solo quando si preme Play. */
(() => {
  "use strict";

  const players = Array.from(document.querySelectorAll(".custom-player"));
  const audioElements = players.map(player => player.querySelector("audio")).filter(Boolean);
  const waveforms = window.portfolioWaveforms || {};
  let latestRequest = 0;

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "--:--";
    const whole = Math.floor(seconds);
    return Math.floor(whole / 60) + ":" + String(whole % 60).padStart(2, "0");
  }

  players.forEach(player => {
    const audio = player.querySelector("audio");
    const button = player.querySelector(".play-btn");
    const progress = player.querySelector(".progress");
    const current = player.querySelector(".current-time");
    const duration = player.querySelector(".duration");
    const timeline = player.querySelector(".timeline");
    const waveform = player.querySelector(".waveform");
    const status = player.querySelector(".player-status");
    const title = player.dataset.title || "brano";

    if (!audio || !button || !progress || !current || !duration || !timeline || !waveform || !status) return;

    const source = audio.querySelector("source");
    const path = (source ? source.getAttribute("src") : audio.getAttribute("src") || "").replace(/^\.\//, "");
    const wave = waveforms[path];
    let bars = [];
    let total = NaN;
    let request = 0;
    let pending = false;
    let lastLit = -1;

    function setStatus(message = "") {
      status.textContent = message;
      status.hidden = !message;
    }

    function setButton(playing) {
      button.querySelector("span").textContent = playing ? "❚❚" : "▶";
      button.setAttribute("aria-label", (playing ? "Pausa " : "Riproduci ") + title);
    }

    function renderPosition() {
      const time = Math.max(0, audio.currentTime || 0);
      const ratio = Number.isFinite(total) && total > 0 ? Math.min(1, time / total) : 0;
      progress.value = String(time);
      current.textContent = formatTime(time);
      timeline.style.setProperty("--played", (ratio * 100).toFixed(2) + "%");
      progress.setAttribute("aria-valuetext", formatTime(time) + " di " + formatTime(total));

      // Colora solo i picchi attraversati, senza ricreare il DOM.
      const lit = Math.floor(ratio * bars.length);
      if (lit !== lastLit) {
        bars.forEach((bar, i) => bar.classList.toggle("is-played", i < lit));
        lastLit = lit;
      }
    }

    function updateDuration() {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        total = audio.duration;
        progress.max = String(total);
        progress.disabled = false;
        duration.textContent = formatTime(total);
      }
      renderPosition();
    }

    // I picchi sono calcolati offline dai file MP3 originali,
    // non generati casualmente e non caricati nuovamente dal browser.
    if (wave && Array.isArray(wave.peaks) && wave.peaks.length > 0) {
      bars = wave.peaks.slice(0, 256).map(value => {
        const bar = document.createElement("span");
        bar.className = "wave-bar";
        const peak = Number(value);
        const safe = Number.isFinite(peak) ? Math.min(1, Math.max(0, peak)) : 0;
        bar.style.setProperty("--peak", Math.max(4, safe * 100) + "%");
        waveform.append(bar);
        return bar;
      });
      timeline.classList.add("has-wave");
      if (Number.isFinite(wave.duration) && wave.duration > 0) {
        duration.textContent = formatTime(wave.duration);
      }
    }

    button.addEventListener("click", async () => {
      if (!audio.paused || pending) {
        pending = false;
        request = 0;
        ++latestRequest;
        audio.pause();
        setButton(false);
        setStatus();
        return;
      }

      // Ferma gli altri player prima di avviare questa riproduzione.
      request = ++latestRequest;
      const thisRequest = request;
      audioElements.forEach(other => { if (other !== audio) other.pause(); });
      if (audio.ended) audio.currentTime = 0;
      if (audio.error) audio.load();
      pending = true;
      setButton(true);
      setStatus("Caricamento…");
      try {
        await audio.play();
        if (thisRequest !== latestRequest || request !== thisRequest) {
          // Un altro brano è stato richiesto durante il caricamento.
          if (request !== latestRequest) audio.pause();
          return;
        }
        setStatus();
      } catch (error) {
        if (thisRequest === latestRequest && request === thisRequest) {
          setButton(false);
          if (error.name !== "AbortError") {
            setStatus("Impossibile riprodurre il file audio. Riprova o controlla il percorso del file.");
          } else {
            setStatus();
          }
        }
      } finally {
        if (request === thisRequest) pending = false;
      }
    });

    audio.addEventListener("play", () => {
      if (request !== latestRequest) { audio.pause(); return; }
      audioElements.forEach(other => { if (other !== audio) other.pause(); });
      setButton(true);
    });
    audio.addEventListener("playing", () => {
      if (request !== latestRequest) { audio.pause(); return; }
      pending = false; setButton(true); setStatus();
    });
    audio.addEventListener("pause", () => {
      if (!audio.paused) return;
      pending = false; request = 0; setButton(false); setStatus();
    });
    audio.addEventListener("ended", () => { pending = false; request = 0; setButton(false); setStatus(); renderPosition(); });

    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("durationchange", updateDuration);
    audio.addEventListener("timeupdate", renderPosition);
    audio.addEventListener("waiting", () => { if (!audio.paused) setStatus("Caricamento…"); });
    audio.addEventListener("seeking", () => { if (!audio.paused) setStatus("Caricamento…"); });
    audio.addEventListener("seeked", () => { renderPosition(); setStatus(); });
    audio.addEventListener("error", () => {
      pending = false;
      setButton(false);
      progress.disabled = true;
      setStatus("File audio non disponibile. Controlla il percorso e il formato.");
    });

    progress.addEventListener("input", () => {
      const target = Number(progress.value);
      if (Number.isFinite(total) && Number.isFinite(target)) {
        try {
          audio.currentTime = Math.min(total, Math.max(0, target));
          renderPosition();
        } catch {
          setStatus("Impossibile raggiungere questa posizione. Attendi il caricamento.");
        }
      }
    });
    updateDuration();
  });
})();
