<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import { Heart } from 'lucide-vue-next';

const emit = defineEmits<{
  (event: 'opened'): void;
}>();

const LETTER_SLIDE_MS = 900;
// Once the letter has slid out, the welcome screen fades in after a 500ms delay
// over 600ms (matches the CSS transition below).
const WELCOME_REVEAL_DELAY_MS = 500;
const WELCOME_FADE_MS = 600;
const WELCOME_REVEAL_MS = WELCOME_REVEAL_DELAY_MS + WELCOME_FADE_MS;

const isOpen = ref(false);
const showWelcome = ref(false);
let revealTimer: number | undefined;
let openedTimer: number | undefined;
let hasEmittedOpened = false;

function emitOpenedOnce() {
  if (hasEmittedOpened) return;
  hasEmittedOpened = true;
  emit('opened');
}

function openLetter() {
  if (isOpen.value) return;
  isOpen.value = true;
  revealTimer = window.setTimeout(() => {
    showWelcome.value = true;
    openedTimer = window.setTimeout(emitOpenedOnce, WELCOME_REVEAL_MS);
  }, LETTER_SLIDE_MS);
}

onBeforeUnmount(() => {
  if (revealTimer !== undefined) window.clearTimeout(revealTimer);
  if (openedTimer !== undefined) window.clearTimeout(openedTimer);
});
</script>

<template>
  <section class="envelope-opening bg-soft-pink" aria-label="A Little Something for You">
    <div
      class="envelope-opening__content"
      :class="{ 'envelope-opening__content--hidden': showWelcome }"
    >
      <h1 class="envelope-heading">A Little Something for You</h1>
      <p class="envelope-subtitle">Made with love, just for you.</p>

      <div class="envelope" :class="{ 'envelope--open': isOpen }" aria-hidden="true">
        <div class="envelope-letter"></div>
        <div class="envelope-body"></div>
        <div class="envelope-flap"></div>
        <Heart class="envelope-seal" :size="34" :stroke-width="1.5" fill="currentColor" />
      </div>

      <button type="button" class="envelope-button" :disabled="isOpen" @click="openLetter">
        Open Your Letter
      </button>
    </div>

    <div
      class="welcome-screen"
      :class="{ 'welcome-screen--visible': showWelcome }"
      :aria-hidden="!showWelcome"
    >
      <h2 class="welcome-heading">Welcome to Our Little Story</h2>
    </div>
  </section>
</template>

<style scoped>
.envelope-opening {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 100dvh;
  padding: 2rem 1.5rem;
  overflow: hidden;
}

.envelope-opening__content {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 26rem;
  text-align: center;
  transition: opacity 500ms ease;
}

.envelope-opening__content--hidden {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition:
    opacity 500ms ease,
    visibility 0s linear 500ms;
}

.welcome-screen {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 2rem 1.5rem;
  opacity: 0;
  pointer-events: none;
  transition: opacity 600ms ease;
}

.welcome-screen--visible {
  opacity: 1;
  pointer-events: auto;
  transition-delay: 500ms;
}

.welcome-heading {
  max-width: 22rem;
  font-family: var(--font-display);
  font-size: clamp(2rem, 8vw, 2.75rem);
  font-weight: 500;
  color: var(--color-burgundy);
  text-align: center;
}

.envelope-heading {
  position: relative;
  z-index: 2;
  font-family: var(--font-display);
  font-size: clamp(2rem, 8vw, 2.75rem);
  font-weight: 500;
  color: var(--color-burgundy);
}

.envelope-subtitle {
  position: relative;
  z-index: 2;
  margin-top: 0.75rem;
  font-family: var(--font-body);
  font-size: clamp(0.95rem, 3.6vw, 1.05rem);
  color: var(--color-burgundy);
  opacity: 0.72;
}

.envelope-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0.85rem 2.25rem;
  border: 0;
  border-radius: 9999px;
  background-color: var(--color-dusty-rose);
  color: var(--color-ivory);
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  cursor: pointer;
  box-shadow: 0 14px 28px -14px rgb(99 46 69 / 0.55);
  transition:
    background-color 0.2s ease,
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.envelope-button:hover:not(:disabled) {
  background-color: var(--color-burgundy);
  transform: translateY(-1px);
  box-shadow: 0 18px 30px -14px rgb(99 46 69 / 0.6);
}

.envelope-button:active:not(:disabled) {
  transform: translateY(0) scale(0.98);
}

.envelope-button:focus-visible {
  outline: 2px solid var(--color-burgundy);
  outline-offset: 3px;
}

.envelope-button:disabled {
  cursor: default;
  opacity: 0.75;
}

.envelope {
  position: relative;
  width: min(82vw, 21rem);
  aspect-ratio: 3 / 2;
  margin-block: clamp(1.75rem, 7vw, 2.75rem);
  perspective: 900px;
}

.envelope-letter {
  position: absolute;
  top: 12%;
  left: 50%;
  z-index: 1;
  width: 74%;
  height: 72%;
  border-radius: 0.45rem 0.45rem 0.25rem 0.25rem;
  background: linear-gradient(180deg, #fffdf9 0%, var(--color-ivory) 100%);
  box-shadow:
    inset 0 0 0 1px rgb(185 110 133 / 0.2),
    0 6px 14px -8px rgb(99 46 69 / 0.3);
  transform: translate(-50%, 0);
  transition: transform 900ms ease-in-out;
}

.envelope-letter::before {
  content: '';
  position: absolute;
  inset: 16% 20% auto;
  height: 0.6rem;
  background:
    linear-gradient(rgb(185 110 133 / 0.35), rgb(185 110 133 / 0.35)) top / 100% 1px no-repeat,
    linear-gradient(rgb(185 110 133 / 0.22), rgb(185 110 133 / 0.22)) bottom / 68% 1px no-repeat;
}

.envelope--open .envelope-letter {
  transform: translate(-50%, -80%);
}

.envelope-body {
  position: absolute;
  z-index: 2;
  inset: 0;
  border-radius: 0.6rem;
  background: linear-gradient(180deg, #fffdf9 0%, var(--color-ivory) 70%, #fbe9e3 100%);
  box-shadow:
    inset 0 0 0 1px rgb(185 110 133 / 0.18),
    0 2px 8px -2px rgb(99 46 69 / 0.12),
    0 18px 36px -18px rgb(99 46 69 / 0.35);
}

.envelope-flap {
  position: absolute;
  z-index: 3;
  inset: 0 0 auto;
  height: 58%;
  background: linear-gradient(180deg, var(--color-ivory) 10%, var(--color-soft-rose) 100%);
  clip-path: polygon(0 0, 100% 0, 50% 100%);
  transform-origin: top center;
  transition:
    transform 800ms ease-in-out,
    z-index 0s linear 400ms;
}

.envelope--open .envelope-flap {
  z-index: 0;
  transform: rotateX(180deg);
}

.envelope-seal {
  position: absolute;
  top: 58%;
  left: 50%;
  z-index: 4;
  width: clamp(1.9rem, 7vw, 2.4rem);
  height: clamp(1.9rem, 7vw, 2.4rem);
  transform: translate(-50%, -50%);
  color: var(--color-burgundy);
  filter: drop-shadow(0 3px 5px rgb(99 46 69 / 0.3));
}

/* Short landscape viewports: keep the whole envelope stage above the fold */
@media (max-height: 600px) and (orientation: landscape) {
  .envelope-opening {
    padding: 1rem 1.5rem;
  }

  .envelope-heading {
    font-size: clamp(1.5rem, 7vh, 2rem);
  }

  .envelope-subtitle {
    margin-top: 0.35rem;
    font-size: 0.9rem;
  }

  .envelope {
    width: min(58vh, 16rem);
    margin-block: 0.75rem;
  }

  .envelope-button {
    padding: 0.6rem 2rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .envelope-button:hover:not(:disabled),
  .envelope-button:active:not(:disabled) {
    transform: none;
  }
}
</style>
