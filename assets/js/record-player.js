import { translate } from './i18n.js';

export function setupRecordPlayer(player, { tracks = [], defaultVolume = 1 } = {}) {
  if (!player || !tracks.length) return () => {};

  const audio = player.querySelector("[data-record-audio]");
  const toggle = player.querySelector("[data-record-toggle]");
  const panel = player.querySelector("[data-record-panel]");
  const play = player.querySelector("[data-record-play]");
  const status = player.querySelector("[data-record-status]");
  const title = player.querySelector("[data-record-title]");
  const progress = player.querySelector("[data-record-progress]");
  const time = player.querySelector("[data-record-time]");
  const previous = player.querySelector("[data-record-prev]");
  const next = player.querySelector("[data-record-next]");
  const playbackIcon = play.querySelector("use");
  const volume = player.querySelector("[data-record-volume]");
  const mute = player.querySelector("[data-record-mute]");
  const volumeIcon = mute.querySelector("use");

  const initialVolume = Number.isFinite(defaultVolume) ? Math.max(0, Math.min(1, defaultVolume)) : 1;
  audio.volume = initialVolume;
  let lastAudibleVolume = initialVolume || 0.5;

  function updateVolume() {
    if (audio.volume > 0) lastAudibleVolume = audio.volume;
    const silent = audio.muted || audio.volume === 0;
    volume.value = silent ? 0 : audio.volume;
    mute.setAttribute("aria-label", translate(silent ? "Unmute" : "Mute"));
    volumeIcon.setAttribute("href", `./assets/icons/player.svg#${silent ? "volume-muted" : "volume"}`);
  }

  mute.addEventListener("click", () => {
    if (audio.volume === 0) {
      audio.volume = lastAudibleVolume;
      audio.muted = false;
    }
    else audio.muted = !audio.muted;
  });

  volume.addEventListener("input", () => {
    audio.volume = Number(volume.value);
    audio.muted = false;
  });

  audio.addEventListener("volumechange", updateVolume);
  document.addEventListener("portfolio-language-change", updateVolume);
  updateVolume();

  let trackIndex = 0;
  let localAudioUrl;
  let seekVersion = 0;

  function showPlaybackState(playing) {
    player.toggleAttribute("data-playing", playing);
    play.setAttribute("aria-label", translate(playing ? "Pause" : "Play"));
    playbackIcon.setAttribute("href", `./assets/icons/player.svg#${playing ? "pause" : "play"}`);
  }

  function formatTime(value) {
    const seconds = Math.floor(value);
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  }

  function updateProgress() {
    const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
    progress.disabled = duration <= 0;
    progress.max = duration;
    progress.value = audio.currentTime;
    progress.style.setProperty("--record-progress", duration ? `${100 * audio.currentTime / duration}%` : "0%");
    time.textContent = `${formatTime(audio.currentTime)} / ${formatTime(duration)}`;
    progress.setAttribute("aria-valuetext", time.textContent);
  }

  function selectTrack(index) {
    seekVersion++;
    if (localAudioUrl) {
      URL.revokeObjectURL(localAudioUrl);
      localAudioUrl = undefined;
    }
    trackIndex = (index + tracks.length) % tracks.length;
    const track = tracks[trackIndex];
    title.textContent = track.title;
    audio.src = track.src;
    updateProgress();
  }

  previous.disabled = next.disabled = tracks.length < 2;
  selectTrack(0);
  player.hidden = false;

  function closePlayer() {
    if (!player.hasAttribute("data-open")) return;

    seekVersion++;
    audio.pause();
    audio.currentTime = 0;
    player.removeAttribute("data-open");
    showPlaybackState(false);
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", translate("Open record player"));
    if (panel.contains(document.activeElement)) toggle.focus({ preventScroll: true });
    panel.inert = true;
    updateProgress();
    status.textContent = "";
  }

  function startPlayback() {
    status.textContent = "";
    audio.play().catch((error) => {
      if (error.name !== "AbortError" && player.hasAttribute("data-open")) {
        status.textContent = translate("Unable to play this track.");
      }
    });
  }

  toggle.addEventListener("click", () => {
    if (player.hasAttribute("data-open")) {
      closePlayer();
      return;
    }

    player.setAttribute("data-open", "");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", translate("Close record player"));
    panel.inert = false;
    startPlayback();
  });

  play.addEventListener("click", () => {
    if (audio.paused) startPlayback();
    else audio.pause();
  });
  for (const [button, offset] of [[previous, -1], [next, 1]]) {
    button.addEventListener("click", () => {
      selectTrack(trackIndex + offset);
      startPlayback();
    });
  }

  progress.addEventListener("input", async () => {
    const position = Number(progress.value);
    const request = ++seekVersion;
    status.textContent = "";

    if (audio.seekable.length && position <= audio.seekable.end(audio.seekable.length - 1)) {
      audio.currentTime = position;
      updateProgress();
      return;
    }

    // Python's static server may serve the MP3 without byte-range support.
    try {
      const response = await fetch(audio.src);
      if (!response.ok) throw new Error("Audio request failed");
      const blob = await response.blob();
      if (request !== seekVersion) return;

      const wasPlaying = !audio.paused;
      localAudioUrl = URL.createObjectURL(blob);
      audio.src = localAudioUrl;
      audio.addEventListener("loadedmetadata", () => {
        if (request !== seekVersion) return;
        audio.currentTime = position;
        updateProgress();
        if (wasPlaying) startPlayback();
      }, { once: true });
      audio.load();
    } catch {
      if (request === seekVersion) status.textContent = translate("Unable to seek in this track.");
    }
  });
  for (const event of ["loadedmetadata", "durationchange", "timeupdate", "emptied"]) {
    audio.addEventListener(event, updateProgress);
  }

  audio.addEventListener("playing", () => {
    if (player.hasAttribute("data-open") && !audio.paused) showPlaybackState(true);
  });
  audio.addEventListener("pause", () => showPlaybackState(false));
  audio.addEventListener("ended", closePlayer);

  document.addEventListener("click", (event) => {
    if (!player.contains(event.target)) closePlayer();
  });

  document.addEventListener("portfolio-language-change", () => {
    const open = player.hasAttribute("data-open");
    toggle.setAttribute("aria-label", translate(open ? "Close record player" : "Open record player"));
    showPlaybackState(player.hasAttribute("data-playing"));
  });

  return closePlayer;
}
