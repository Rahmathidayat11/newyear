<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { Music, Volume2, VolumeX } from 'lucide-vue-next';

defineOptions({ name: 'BackgroundMusic' });

const props = withDefaults(defineProps<{ showControls?: boolean }>(), {
  showControls: true,
});

const AUDIO_SRC = '/audio/background-music.mp3';
const DEFAULT_VOLUME_PERCENT = 35;

const audioEl = ref<HTMLAudioElement | null>(null);
const isPlaying = ref(false);
const isUnavailable = ref(false);
const volume = ref(DEFAULT_VOLUME_PERCENT);
const isMuted = ref(false);

const isEffectivelyMuted = computed(() => isMuted.value || volume.value === 0);

const buttonLabel = computed(() => {
  if (isUnavailable.value) return 'Background music unavailable';
  return isPlaying.value ? 'Pause romantic piano music' : 'Play romantic piano music';
});

const muteLabel = computed(() =>
  isEffectivelyMuted.value ? 'Unmute background music' : 'Mute background music',
);

function applyVolume() {
  const audio = audioEl.value;
  if (!audio) return;

  audio.volume = Math.min(1, Math.max(0, volume.value / 100));
  audio.muted = isMuted.value;
}

function handleVolumeInput(event: Event) {
  const input = event.target as HTMLInputElement;
  const next = Number(input.value);
  volume.value = Number.isFinite(next)
    ? Math.min(100, Math.max(0, next))
    : DEFAULT_VOLUME_PERCENT;

  if (volume.value > 0 && isMuted.value) isMuted.value = false;

  applyVolume();
}

function toggleMute() {
  if (isEffectivelyMuted.value) {
    isMuted.value = false;
    if (volume.value === 0) volume.value = DEFAULT_VOLUME_PERCENT;
  } else {
    isMuted.value = true;
  }

  applyVolume();
}

onMounted(applyVolume);

function handlePlayError() {
  isPlaying.value = false;
  isUnavailable.value = true;
}

async function toggleMusic() {
  const audio = audioEl.value;
  if (!audio) return;

  if (isPlaying.value) {
    audio.pause();
    isPlaying.value = false;
    return;
  }

  const wasUnavailable = isUnavailable.value;
  isUnavailable.value = false;
  applyVolume();
  if (wasUnavailable) audio.load();

  try {
    await audio.play();
    isPlaying.value = true;
  } catch {
    handlePlayError();
  }
}

// Called from the envelope's "Open Your Letter" click so playback starts inside
// the user gesture (the only way browsers allow audio to begin without a
// separate click on the music button).
async function startPlayback() {
  const audio = audioEl.value;
  if (!audio || isPlaying.value) return;

  isUnavailable.value = false;
  applyVolume();

  try {
    await audio.play();
    isPlaying.value = true;
  } catch {
    isPlaying.value = false;
  }
}

defineExpose({ startPlayback });
</script>

<template>
  <div v-if="props.showControls" class="bg-music-controls" role="group" aria-label="Background music controls">
    <button
      type="button"
      class="bg-music__mute"
      :aria-pressed="isEffectivelyMuted"
      :aria-label="muteLabel"
      :title="muteLabel"
      @click="toggleMute"
    >
      <VolumeX
        v-if="isEffectivelyMuted"
        class="bg-music__icon"
        :size="16"
        aria-hidden="true"
      />
      <Volume2 v-else class="bg-music__icon" :size="16" aria-hidden="true" />
    </button>

    <input
      class="bg-music__slider"
      type="range"
      min="0"
      max="100"
      step="1"
      :value="volume"
      :style="{ '--volume-fill': `${volume}%` }"
      :aria-valuetext="`${volume}%`"
      aria-label="Music volume"
      @input="handleVolumeInput"
    />

    <button
      type="button"
      class="bg-music"
      :class="{ 'bg-music--playing': isPlaying }"
      :aria-pressed="isPlaying"
      :aria-label="buttonLabel"
      :title="buttonLabel"
      @click="toggleMusic"
    >
      <Music v-if="isPlaying" class="bg-music__icon" :size="18" aria-hidden="true" />
      <VolumeX v-else class="bg-music__icon" :size="18" aria-hidden="true" />
    </button>
  </div>

  <audio
    ref="audioEl"
    class="bg-music__audio"
    :src="AUDIO_SRC"
    loop
    preload="auto"
    @play="isPlaying = true"
    @error="handlePlayError"
    @pause="isPlaying = false"
    @ended="isPlaying = false"
  ></audio>
</template>

<style scoped>
.bg-music-controls {
  position: fixed;
  right: calc(clamp(1rem, 4vw, 1.75rem) + env(safe-area-inset-right, 0px));
  bottom: calc(clamp(1rem, 4vw, 1.75rem) + env(safe-area-inset-bottom, 0px));
  z-index: 50;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.35rem 0.3rem 0.45rem;
  border: 1px solid rgb(185 110 133 / 0.28);
  border-radius: 9999px;
  background: color-mix(in srgb, var(--color-ivory, #fff8f0) 94%, transparent);
  box-shadow:
    0 6px 18px rgb(99 46 69 / 0.16),
    0 2px 5px rgb(99 46 69 / 0.1);
  animation: music-pill-in 650ms cubic-bezier(0.22, 1, 0.36, 1) 450ms both;
}

@keyframes music-pill-in {
  from {
    opacity: 0;
    transform: translate3d(0, 16px, 0) scale(0.94);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
}

.bg-music {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: clamp(2.5rem, 8vw, 3rem);
  height: clamp(2.5rem, 8vw, 3rem);
  flex: none;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: var(--color-dusty-rose, #b96e85);
  color: #fff8f0;
  cursor: pointer;
  box-shadow: 0 6px 16px rgb(99 46 69 / 0.22), 0 2px 5px rgb(99 46 69 / 0.14);
  transition: transform 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease;
}

.bg-music:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 22px rgb(99 46 69 / 0.28), 0 3px 7px rgb(99 46 69 / 0.16);
}

.bg-music:active {
  transform: translateY(0) scale(0.96);
}

.bg-music:focus-visible {
  outline: 2px solid var(--color-burgundy, #632e45);
  outline-offset: 3px;
}

.bg-music__mute {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  flex: none;
  padding: 0;
  border: 1px solid rgb(185 110 133 / 0.35);
  border-radius: 50%;
  background: var(--color-ivory, #fff8f0);
  color: var(--color-dusty-rose, #b96e85);
  cursor: pointer;
  transition: transform 0.2s ease, background-color 0.2s ease, color 0.2s ease;
}

.bg-music__mute:hover {
  background: var(--color-soft-rose, #f6d5de);
  color: var(--color-burgundy, #632e45);
}

.bg-music__mute:active {
  transform: scale(0.94);
}

.bg-music__mute:focus-visible {
  outline: 2px solid var(--color-burgundy, #632e45);
  outline-offset: 3px;
}

.bg-music__slider {
  --volume-fill: 35%;
  width: clamp(3.75rem, 18vw, 5.5rem);
  height: 2.5rem;
  flex: none;
  margin: 0;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  accent-color: var(--color-dusty-rose, #b96e85);
}

.bg-music__slider:focus-visible {
  outline: 2px solid var(--color-burgundy, #632e45);
  outline-offset: 2px;
  border-radius: 9999px;
}

.bg-music__slider::-webkit-slider-runnable-track {
  height: 0.3rem;
  border-radius: 9999px;
  background: linear-gradient(
    90deg,
    var(--color-dusty-rose, #b96e85) 0 var(--volume-fill),
    rgb(185 110 133 / 0.22) var(--volume-fill) 100%
  );
}

.bg-music__slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 1rem;
  height: 1rem;
  margin-top: -0.35rem;
  border: 2px solid var(--color-ivory, #fff8f0);
  border-radius: 50%;
  background: var(--color-dusty-rose, #b96e85);
  box-shadow: 0 2px 5px rgb(99 46 69 / 0.3);
}

.bg-music__slider::-moz-range-track {
  height: 0.3rem;
  border-radius: 9999px;
  background: rgb(185 110 133 / 0.22);
}

.bg-music__slider::-moz-range-progress {
  height: 0.3rem;
  border-radius: 9999px;
  background: var(--color-dusty-rose, #b96e85);
}

.bg-music__slider::-moz-range-thumb {
  width: 1rem;
  height: 1rem;
  border: 2px solid var(--color-ivory, #fff8f0);
  border-radius: 50%;
  background: var(--color-dusty-rose, #b96e85);
  box-shadow: 0 2px 5px rgb(99 46 69 / 0.3);
}

.bg-music__icon {
  display: block;
  pointer-events: none;
}

.bg-music__audio {
  display: none;
}

@media (max-width: 600px), (pointer: coarse) {
  .bg-music-controls {
    gap: 0.3rem;
    padding: 0.25rem 0.3rem 0.25rem 0.35rem;
  }

  .bg-music,
  .bg-music__mute {
    width: 2.75rem;
    height: 2.75rem;
  }

  .bg-music__slider {
    height: 2.75rem;
  }
}

@media (max-width: 480px) {
  .bg-music-controls {
    right: calc(0.85rem + env(safe-area-inset-right, 0px));
    bottom: calc(0.85rem + env(safe-area-inset-bottom, 0px));
  }

  .bg-music__slider {
    width: 3.75rem;
  }
}
</style>
