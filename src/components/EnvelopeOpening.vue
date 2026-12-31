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
    <div class="envelope-opening__decor" aria-hidden="true">
      <span class="envelope-opening__glow envelope-opening__glow--one"></span>
      <span class="envelope-opening__glow envelope-opening__glow--two"></span>
      <Heart
        class="envelope-opening__float-heart envelope-opening__float-heart--one"
        :size="18"
        :stroke-width="1.4"
        fill="currentColor"
      />
      <Heart
        class="envelope-opening__float-heart envelope-opening__float-heart--two"
        :size="13"
        :stroke-width="1.4"
        fill="currentColor"
      />
      <Heart
        class="envelope-opening__float-heart envelope-opening__float-heart--three"
        :size="22"
        :stroke-width="1.4"
        fill="currentColor"
      />
    </div>

    <div
      class="envelope-opening__content"
      :class="{ 'envelope-opening__content--hidden': showWelcome }"
    >
      <h1 class="envelope-heading">A Little Something for You</h1>
      <p class="envelope-subtitle">Made with love, just for you.</p>

      <div class="envelope" :class="{ 'envelope--open': isOpen }" aria-hidden="true">
        <span class="envelope-sparkle envelope-sparkle--one"></span>
        <span class="envelope-sparkle envelope-sparkle--two"></span>
        <span class="envelope-sparkle envelope-sparkle--three"></span>
        <span class="envelope-sparkle envelope-sparkle--four"></span>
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
      <Heart
        class="welcome-heart"
        :size="24"
        :stroke-width="1.5"
        fill="currentColor"
        aria-hidden="true"
      />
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

.envelope-opening__decor {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.envelope-opening__glow {
  position: absolute;
  border-radius: 9999px;
  filter: blur(56px);
  pointer-events: none;
  animation: envelope-glow-drift var(--glow-duration, 16s) ease-in-out var(--glow-delay, 0s)
    infinite;
}

.envelope-opening__glow--one {
  top: -14%;
  left: -18%;
  width: min(24rem, 70vw);
  aspect-ratio: 1;
  background: var(--color-soft-rose);
  opacity: 0.6;
  --glow-duration: 15s;
}

.envelope-opening__glow--two {
  right: -20%;
  bottom: -16%;
  width: min(26rem, 75vw);
  aspect-ratio: 1;
  background: var(--color-dusty-rose);
  opacity: 0.16;
  --glow-duration: 19s;
  --glow-delay: -6s;
}

.envelope-opening__float-heart {
  position: absolute;
  color: var(--color-dusty-rose);
  opacity: 0.32;
  filter: drop-shadow(0 3px 6px rgb(99 46 69 / 0.16));
  animation: envelope-heart-drift var(--heart-duration, 10s) ease-in-out var(--heart-delay, 0s)
    infinite;
}

.envelope-opening__float-heart--one {
  top: 16%;
  left: 9%;
  --heart-duration: 10s;
  --heart-delay: -2s;
}

.envelope-opening__float-heart--two {
  top: 26%;
  right: 11%;
  --heart-duration: 8.5s;
  --heart-delay: -4.5s;
}

.envelope-opening__float-heart--three {
  bottom: 14%;
  left: 14%;
  opacity: 0.24;
  --heart-duration: 11.5s;
  --heart-delay: -6.5s;
}

.envelope-opening__content {
  position: relative;
  z-index: 1;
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
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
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

.welcome-heart {
  color: var(--color-dusty-rose);
  filter: drop-shadow(0 4px 8px rgb(99 46 69 / 0.2));
  transform-origin: center;
}

.welcome-screen--visible .welcome-heart {
  animation: welcome-rise-in 700ms cubic-bezier(0.22, 1, 0.36, 1) 480ms both;
}

.welcome-screen--visible .welcome-heading {
  animation: welcome-rise-in 800ms cubic-bezier(0.22, 1, 0.36, 1) 600ms both;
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
  animation: envelope-rise 700ms cubic-bezier(0.22, 1, 0.36, 1) 80ms both;
}

.envelope-subtitle {
  position: relative;
  z-index: 2;
  margin-top: 0.75rem;
  font-family: var(--font-body);
  font-size: clamp(0.95rem, 3.6vw, 1.05rem);
  color: var(--color-burgundy);
  opacity: 0.72;
  animation: envelope-rise 700ms cubic-bezier(0.22, 1, 0.36, 1) 200ms both;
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
  animation: envelope-rise 700ms cubic-bezier(0.22, 1, 0.36, 1) 560ms backwards;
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
  animation:
    envelope-pop 900ms cubic-bezier(0.22, 1, 0.36, 1) 300ms both,
    envelope-float 5.6s ease-in-out 1500ms infinite;
}

.envelope::before {
  content: '';
  position: absolute;
  inset: -20% -14%;
  z-index: 0;
  border-radius: 9999px;
  background: radial-gradient(
    closest-side,
    rgb(255 255 255 / 0.8) 0%,
    rgb(246 213 222 / 0.55) 46%,
    transparent 76%
  );
  filter: blur(18px);
  pointer-events: none;
  animation: envelope-halo 5.5s ease-in-out infinite;
}

.envelope-sparkle {
  position: absolute;
  z-index: 5;
  width: var(--sparkle-size, 0.55rem);
  height: var(--sparkle-size, 0.55rem);
  background: radial-gradient(circle, #fff 0%, #f9d6e0 45%, rgb(185 110 133 / 0.4) 100%);
  clip-path: polygon(50% 0%, 60% 40%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0% 50%, 40% 40%);
  pointer-events: none;
  animation: envelope-sparkle-twinkle var(--sparkle-duration, 2.8s) ease-in-out
    var(--sparkle-delay, 0s) infinite;
}

.envelope-sparkle--one {
  top: -9%;
  left: 8%;
  --sparkle-size: 0.6rem;
  --sparkle-delay: -0.4s;
}

.envelope-sparkle--two {
  top: 4%;
  right: -3%;
  --sparkle-size: 0.42rem;
  --sparkle-duration: 3.2s;
  --sparkle-delay: -1.5s;
}

.envelope-sparkle--three {
  bottom: 2%;
  left: -4%;
  --sparkle-size: 0.36rem;
  --sparkle-duration: 3.4s;
  --sparkle-delay: -2.2s;
}

.envelope-sparkle--four {
  right: 12%;
  bottom: -8%;
  --sparkle-size: 0.5rem;
  --sparkle-delay: -1s;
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
  transform-origin: center;
  animation: envelope-seal-beat 2.6s ease-in-out 1.1s infinite;
  transition:
    opacity 320ms ease 120ms,
    scale 360ms ease 120ms,
    rotate 360ms ease 120ms;
}

.envelope--open .envelope-seal {
  opacity: 0;
  scale: 0.35;
  rotate: -14deg;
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

@keyframes envelope-rise {
  from {
    opacity: 0;
    transform: translate3d(0, 18px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes envelope-pop {
  0% {
    opacity: 0;
    transform: translate3d(0, 26px, 0) scale(0.86);
  }
  60% {
    opacity: 1;
    transform: translate3d(0, -6px, 0) scale(1.015);
  }
  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
}

@keyframes envelope-float {
  0%,
  100% {
    transform: translate3d(0, 0, 0) rotate(0deg);
  }
  50% {
    transform: translate3d(0, -9px, 0) rotate(-1deg);
  }
}

@keyframes envelope-seal-beat {
  0%,
  100% {
    transform: translate(-50%, -50%) scale(1);
  }
  50% {
    transform: translate(-50%, -50%) scale(1.14);
  }
}

@keyframes envelope-sparkle-twinkle {
  0%,
  100% {
    opacity: 0.2;
    transform: scale(0.7) rotate(0deg);
  }
  50% {
    opacity: 0.95;
    transform: scale(1.05) rotate(25deg);
  }
}

@keyframes envelope-halo {
  0%,
  100% {
    opacity: 0.6;
    transform: scale(0.96);
  }
  50% {
    opacity: 0.95;
    transform: scale(1.05);
  }
}

@keyframes envelope-glow-drift {
  0%,
  100% {
    transform: translate3d(0, 0, 0) scale(1);
  }
  50% {
    transform: translate3d(0, -18px, 0) scale(1.08);
  }
}

@keyframes envelope-heart-drift {
  0%,
  100% {
    opacity: 0.2;
    transform: translate3d(0, 0, 0) rotate(-8deg);
  }
  50% {
    opacity: 0.48;
    transform: translate3d(0, -22px, 0) rotate(6deg);
  }
}

@keyframes welcome-rise-in {
  from {
    opacity: 0;
    transform: translate3d(0, 16px, 0) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .envelope-heading,
  .envelope-subtitle,
  .envelope,
  .envelope::before,
  .envelope-button,
  .envelope-sparkle,
  .envelope-seal,
  .envelope-opening__glow,
  .envelope-opening__float-heart,
  .welcome-screen--visible .welcome-heart,
  .welcome-screen--visible .welcome-heading {
    animation: none;
  }

  .envelope-button:hover:not(:disabled),
  .envelope-button:active:not(:disabled) {
    transform: none;
  }
}
</style>
