/*
 * CONFIGURAZIONE / CONFIGURATION
 * Sostituisci le stringhe vuote con l'URL pubblico del brano o della playlist
 * (https://soundcloud.com/utente/brano), oppure con l'URL src dell'iframe
 * generato da SoundCloud tramite Condividi > Embed.
 * Non inserire brani privati o link segreti in un repository pubblico.
 */
const tracks = {
  work1: "",
  work2: "",
};

const isEnglish = document.documentElement.lang === "en";
const strings = isEnglish ? {
  missing: "SoundCloud link not added yet.",
  invalid: "Check the SoundCloud link in the configuration.",
  load: "Load SoundCloud player",
  privacy: "Loading the player connects to SoundCloud.",
  open: "Open on SoundCloud",
} : {
  missing: "Link SoundCloud non ancora inserito.",
  invalid: "Controlla il link SoundCloud nella configurazione.",
  load: "Carica il player SoundCloud",
  privacy: "Caricando il player ti connetterai a SoundCloud.",
  open: "Apri su SoundCloud",
};

function playerConfig(raw) {
  if (!raw) return null;
  let input;
  try { input = new URL(raw); } catch { return null; }
  if (input.protocol !== "https:") return null;
  let url, original = null;
  if (input.hostname === "w.soundcloud.com" && input.pathname === "/player/") {
    url = input;
  } else if (["soundcloud.com", "www.soundcloud.com"].includes(input.hostname) && input.pathname.split("/").filter(Boolean).length >= 2) {
    original = input.href;
    url = new URL("https://w.soundcloud.com/player/");
    url.searchParams.set("url", original);
  } else {
    return null;
  }
  url.searchParams.set("auto_play", "false");
  url.searchParams.set("visual", "false");
  url.searchParams.set("color", "#32644d");
  const media = url.searchParams.get("url") || "";
  const height = /\/(sets|playlists)\//.test(media) ? 450 : 166;
  return { src: url.href, original, height };
}

document.querySelectorAll(".sound-slot").forEach((slot) => {
  const raw = tracks[slot.dataset.track];
  const config = playerConfig(raw);
  slot.replaceChildren();
  if (!config) {
    const message = document.createElement("p");
    message.className = "subtle";
    message.textContent = raw ? strings.invalid : strings.missing;
    slot.append(message);
    return;
  }
  const button = document.createElement("button");
  button.className = "btn";
  button.type = "button";
  button.textContent = strings.load;
  const note = document.createElement("p");
  note.className = "subtle";
  note.textContent = strings.privacy;
  slot.append(button, note);
  if (config.original) {
    const link = document.createElement("a");
    link.href = config.original;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = strings.open;
    slot.append(link);
  }
  button.addEventListener("click", () => {
    const frame = document.createElement("iframe");
    frame.src = config.src;
    frame.title = slot.dataset.title || "SoundCloud";
    frame.height = config.height;
    frame.allow = "autoplay";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    slot.classList.add("is-loaded");
    slot.replaceChildren(frame);
    frame.focus();
  }, { once: true });
});
