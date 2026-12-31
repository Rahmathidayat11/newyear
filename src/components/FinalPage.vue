<script setup lang="ts">
import { vReveal } from '@/directives/reveal';

defineOptions({ name: 'FinalPage' });
</script>

<template>
  <section class="final-page" aria-labelledby="final-title">
    <div class="final-page__decor" aria-hidden="true">
      <span class="final-page__light final-page__light--1"></span>
      <span class="final-page__light final-page__light--2"></span>
      <span class="final-page__light final-page__light--3"></span>

      <span class="final-page__mini-heart final-page__mini-heart--1"></span>
      <span class="final-page__mini-heart final-page__mini-heart--2"></span>
      <span class="final-page__mini-heart final-page__mini-heart--3"></span>
      <span class="final-page__mini-heart final-page__mini-heart--4"></span>
      <span class="final-page__mini-heart final-page__mini-heart--5"></span>

      <span class="final-page__star final-page__star--1"></span>
      <span class="final-page__star final-page__star--2"></span>
      <span class="final-page__star final-page__star--3"></span>
      <span class="final-page__star final-page__star--4"></span>
      <span class="final-page__star final-page__star--5"></span>
    </div>

    <div class="final-page__inner" v-reveal="{ gate: true }">
      <span class="final-page__heart" aria-hidden="true"></span>
      <h2 id="final-title" class="final-page__title">And Into Another Year, With You</h2>
      <p class="final-page__message">
        No matter how many years pass, I hope I get to keep choosing you, in every little moment.
      </p>
      <span class="final-page__divider" aria-hidden="true"></span>
      <p class="final-page__closing">Happy New Year 2027, my love ♡</p>
    </div>
  </section>
</template>

<style scoped>
.final-page {
  position: relative;
  width: 100%;
  overflow: hidden;
  padding: clamp(4.5rem, 12vw, 7rem) clamp(1.25rem, 5vw, 1.5rem);
  text-align: center;
  color: var(--color-burgundy, #632e45);
  background:
    radial-gradient(90% 70% at 50% 0%, #fffdfa 0%, rgb(255 248 240 / 0) 60%),
    radial-gradient(70% 60% at 12% 18%, rgb(252 232 237 / 0.9) 0%, transparent 70%),
    radial-gradient(75% 65% at 88% 82%, rgb(246 213 222 / 0.85) 0%, transparent 72%),
    linear-gradient(
      180deg,
      var(--color-ivory, #fff8f0) 0%,
      #fdf1f4 48%,
      var(--color-blush, #fce8ed) 100%
    );
}

.final-page__decor {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.final-page__inner {
  position: relative;
  z-index: 1;
  max-width: 40rem;
  margin-inline: auto;
}

/* Entrance keyframes below wait until the closing content scrolls into view. */
.final-page__inner .final-page__heart,
.final-page__inner .final-page__title,
.final-page__inner .final-page__message,
.final-page__inner .final-page__divider,
.final-page__inner .final-page__closing {
  animation-play-state: paused;
}

.final-page__inner.is-revealed .final-page__heart,
.final-page__inner.is-revealed .final-page__title,
.final-page__inner.is-revealed .final-page__message,
.final-page__inner.is-revealed .final-page__divider,
.final-page__inner.is-revealed .final-page__closing {
  animation-play-state: running;
}

.final-page__light {
  position: absolute;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgb(246 185 201 / 0.55) 0%,
    rgb(246 213 222 / 0.32) 46%,
    transparent 72%
  );
  filter: blur(1.75rem);
}

.final-page__light--1 {
  top: -6%;
  left: -8%;
  width: clamp(10rem, 42vw, 17rem);
  opacity: 0.55;
}

.final-page__light--2 {
  right: -10%;
  bottom: -8%;
  width: clamp(11rem, 46vw, 19rem);
  opacity: 0.5;
}

.final-page__light--3 {
  top: 40%;
  right: 16%;
  width: clamp(7rem, 26vw, 11rem);
  opacity: 0.35;
}

.final-page__mini-heart {
  position: absolute;
  width: var(--heart-size, 0.6rem);
  height: var(--heart-size, 0.6rem);
  background: var(--heart-color, #f0a8bb);
  opacity: var(--heart-opacity, 0.28);
  transform: rotate(-45deg);
  animation: final-heart-float var(--heart-duration, 6.5s) ease-in-out var(--heart-delay, 0s) infinite;
}

.final-page__mini-heart::before,
.final-page__mini-heart::after {
  content: '';
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: inherit;
}

.final-page__mini-heart::before {
  top: -50%;
  left: 0;
}

.final-page__mini-heart::after {
  top: 0;
  left: 50%;
}

.final-page__mini-heart--1 {
  top: 16%;
  left: 9%;
  --heart-size: 0.7rem;
  --heart-color: #f0a8bb;
  --heart-opacity: 0.3;
  --heart-duration: 6.2s;
  --heart-delay: -1.2s;
}

.final-page__mini-heart--2 {
  top: 27%;
  right: 10%;
  --heart-size: 0.5rem;
  --heart-color: #b96e85;
  --heart-opacity: 0.18;
  --heart-duration: 7s;
  --heart-delay: -2.8s;
}

.final-page__mini-heart--3 {
  bottom: 24%;
  left: 12%;
  --heart-size: 0.55rem;
  --heart-color: #f6b9c9;
  --heart-opacity: 0.35;
  --heart-duration: 6.6s;
  --heart-delay: -0.5s;
}

.final-page__mini-heart--4 {
  bottom: 13%;
  right: 14%;
  --heart-size: 0.8rem;
  --heart-color: #f0a8bb;
  --heart-opacity: 0.22;
  --heart-duration: 7.4s;
  --heart-delay: -3.6s;
}

.final-page__mini-heart--5 {
  top: 60%;
  right: 6%;
  --heart-size: 0.42rem;
  --heart-color: #b96e85;
  --heart-opacity: 0.16;
  --heart-duration: 6.9s;
  --heart-delay: -1.9s;
}

.final-page__star {
  position: absolute;
  width: var(--star-size, 0.55rem);
  height: var(--star-size, 0.55rem);
  background: radial-gradient(circle, #fffdf8 0%, #ffeccb 65%, rgb(244 205 120 / 0) 100%);
  clip-path: polygon(50% 0%, 60% 40%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0% 50%, 40% 40%);
  opacity: var(--star-opacity, 0.35);
  animation: final-star-twinkle var(--star-duration, 6.5s) ease-in-out var(--star-delay, 0s) infinite;
}

.final-page__star--1 {
  top: 12%;
  right: 20%;
  --star-size: 0.7rem;
  --star-opacity: 0.42;
  --star-duration: 5.8s;
  --star-delay: -0.8s;
}

.final-page__star--2 {
  top: 32%;
  left: 18%;
  --star-size: 0.45rem;
  --star-opacity: 0.3;
  --star-duration: 6.6s;
  --star-delay: -2.4s;
}

.final-page__star--3 {
  bottom: 30%;
  right: 20%;
  --star-size: 0.55rem;
  --star-opacity: 0.35;
  --star-duration: 7.4s;
  --star-delay: -3.9s;
}

.final-page__star--4 {
  bottom: 11%;
  left: 22%;
  --star-size: 0.4rem;
  --star-opacity: 0.28;
  --star-duration: 7s;
  --star-delay: -1.5s;
}

.final-page__star--5 {
  top: 8%;
  left: 30%;
  --star-size: 0.4rem;
  --star-opacity: 0.26;
  --star-duration: 5.4s;
  --star-delay: -3.1s;
}

.final-page__heart {
  position: relative;
  display: inline-block;
  width: 0.8rem;
  height: 0.8rem;
  margin-bottom: clamp(1.25rem, 4vw, 1.75rem);
  background: var(--color-dusty-rose, #b96e85);
  transform: rotate(-45deg);
  filter: drop-shadow(0 3px 6px rgb(185 110 133 / 0.35));
  animation: final-fade-in 0.9s ease-out 0.05s both;
}

.final-page__heart::before,
.final-page__heart::after {
  content: '';
  position: absolute;
  width: 0.8rem;
  height: 0.8rem;
  border-radius: 50%;
  background: inherit;
}

.final-page__heart::before {
  top: -0.4rem;
  left: 0;
}

.final-page__heart::after {
  top: 0;
  left: 0.4rem;
}

.final-page__title {
  font-family: var(--font-display, serif);
  font-size: clamp(2.1rem, 7.5vw, 3.4rem);
  font-weight: 500;
  line-height: 1.12;
  letter-spacing: 0.01em;
  text-wrap: balance;
  animation: final-fade-up 0.9s ease-out 0.15s both;
}

.final-page__message {
  max-width: 34rem;
  margin: clamp(1.1rem, 4vw, 1.5rem) auto 0;
  font-family: var(--font-display, serif);
  font-style: italic;
  font-size: clamp(1.15rem, 4.2vw, 1.5rem);
  line-height: 1.65;
  color: var(--color-burgundy, #632e45);
  opacity: 0.9;
  text-wrap: pretty;
  animation: final-message-in 0.9s ease-out 0.5s both;
}

.final-page__divider {
  position: relative;
  display: block;
  width: clamp(5rem, 24vw, 8rem);
  height: 1px;
  margin: clamp(1.6rem, 5vw, 2.1rem) auto clamp(1.15rem, 3.5vw, 1.4rem);
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgb(185 110 133 / 0.45) 30%,
    rgb(185 110 133 / 0.45) 70%,
    transparent 100%
  );
  animation: final-fade-in 0.9s ease-out 0.85s both;
}

.final-page__divider::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0.34rem;
  height: 0.34rem;
  background: var(--color-dusty-rose, #b96e85);
  opacity: 0.55;
  transform: translate(-50%, -50%) rotate(45deg);
}

.final-page__closing {
  margin-top: 0;
  font-family: var(--font-display, serif);
  font-size: clamp(1.05rem, 4vw, 1.3rem);
  font-weight: 500;
  line-height: 1.4;
  letter-spacing: 0.04em;
  color: var(--color-dusty-rose, #b96e85);
  animation: final-fade-up 0.9s ease-out 0.95s both;
}

@keyframes final-fade-in {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@keyframes final-fade-up {
  from {
    opacity: 0;
    transform: translateY(0.75rem);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes final-message-in {
  from {
    opacity: 0;
    transform: translateY(0.75rem);
  }

  to {
    opacity: 0.9;
    transform: translateY(0);
  }
}

@keyframes final-heart-float {
  0%,
  100% {
    transform: translateY(0) rotate(-45deg);
  }

  50% {
    transform: translateY(-0.3rem) rotate(-45deg);
  }
}

@keyframes final-star-twinkle {
  0%,
  100% {
    opacity: calc(var(--star-opacity, 0.35) * 0.35);
    transform: scale(0.72);
  }

  50% {
    opacity: var(--star-opacity, 0.35);
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .final-page__heart,
  .final-page__title,
  .final-page__message,
  .final-page__divider,
  .final-page__closing,
  .final-page__mini-heart,
  .final-page__star {
    animation: none;
  }
}
</style>
