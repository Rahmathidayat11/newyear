<script setup lang="ts">
import { ref } from 'vue';
import { vReveal } from '@/directives/reveal';

const bloomed = ref(false);
</script>

<template>
  <section class="garden-section" aria-labelledby="garden-title">
    <h2 id="garden-title" class="garden-title" v-reveal="{ gate: true }">
      A Little Garden for You
    </h2>
    <p class="garden-subtitle" v-reveal="{ gate: true }">A little place filled with love.</p>

    <div class="garden" :class="{ 'garden--bloomed': bloomed }">
      <div class="garden-decor" aria-hidden="true">
        <span class="butterfly butterfly--1"></span>
        <span class="butterfly butterfly--2"></span>
        <span class="firefly firefly--1"></span>
        <span class="firefly firefly--2"></span>
        <span class="firefly firefly--3"></span>
        <span class="firefly firefly--4"></span>
        <span class="firefly firefly--5"></span>
        <span class="sparkle sparkle--1"></span>
        <span class="sparkle sparkle--2"></span>
        <span class="sparkle sparkle--3"></span>
        <span class="sparkle sparkle--4"></span>
        <span class="sparkle sparkle--5"></span>
      </div>

      <div class="flower flower--1">
        <span class="flower__stem"></span>
        <span class="flower__leaf"></span>
        <span class="flower__petals"></span>
        <span class="flower__center"></span>
      </div>
      <div class="flower flower--2">
        <span class="flower__stem"></span>
        <span class="flower__leaf"></span>
        <span class="flower__petals"></span>
        <span class="flower__center"></span>
      </div>
      <div class="flower flower--3">
        <span class="flower__stem"></span>
        <span class="flower__leaf"></span>
        <span class="flower__petals"></span>
        <span class="flower__center"></span>
      </div>
      <div class="flower flower--4">
        <span class="flower__stem"></span>
        <span class="flower__leaf"></span>
        <span class="flower__petals"></span>
        <span class="flower__center"></span>
      </div>
      <div class="flower flower--5">
        <span class="flower__stem"></span>
        <span class="flower__leaf"></span>
        <span class="flower__petals"></span>
        <span class="flower__center"></span>
      </div>
    </div>

    <div class="garden-actions" v-reveal="{ gate: true }">
      <button type="button" class="garden-button" @click="bloomed = true">
        {{ bloomed ? 'You made my garden bloom ♡' : 'Touch the Flowers' }}
      </button>
    </div>

    <div class="garden-status" role="status" aria-live="polite">
      <div v-if="bloomed" class="garden-message">
        <span class="garden-message__heart" aria-hidden="true"></span>
        <p class="garden-message__text">
          If I could give you one thing in life, it would be the ability to see yourself through my
          eyes. Then you would know how special you are to me.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.garden-section {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: clamp(2.5rem, 8vw, 4rem) clamp(1rem, 5vw, 1.5rem);
  text-align: center;
  color: var(--color-burgundy, #632e45);
}

.garden-section::before {
  content: '';
  position: absolute;
  top: 56%;
  left: 50%;
  z-index: -1;
  width: min(48rem, 140vw);
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  background: radial-gradient(
    circle,
    rgb(246 213 222 / 0.65) 0%,
    rgb(252 232 237 / 0.4) 38%,
    transparent 70%
  );
  pointer-events: none;
}

.garden-title {
  font-family: var(--font-display, serif);
  font-size: clamp(1.9rem, 6.5vw, 2.6rem);
  font-weight: 500;
  line-height: 1.15;
  letter-spacing: 0.01em;
}

.garden-subtitle {
  margin-top: 0.65rem;
  font-size: clamp(0.95rem, 3.4vw, 1.05rem);
  line-height: 1.6;
  opacity: 0.78;
}

/* Title, subtitle and button rise in once they scroll into view. */
.garden-title,
.garden-subtitle,
.garden-actions {
  animation: garden-rise-in 800ms cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-play-state: paused;
}

.garden-title.is-revealed,
.garden-subtitle.is-revealed,
.garden-actions.is-revealed {
  animation-play-state: running;
}

@keyframes garden-rise-in {
  from {
    opacity: 0;
    transform: translate3d(0, 18px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

.garden {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: clamp(0.3rem, 1.8vw, 1.25rem);
  max-width: 30rem;
  margin: clamp(1.75rem, 6vw, 2.5rem) auto 0;
  padding: clamp(2rem, 7vw, 2.75rem) clamp(0.75rem, 4vw, 1.75rem)
    clamp(0.9rem, 3vw, 1.25rem);
  overflow: hidden;
  border: 1px solid rgb(185 110 133 / 0.3);
  border-radius: 1.75rem;
  background:
    radial-gradient(120% 85% at 50% 0%, rgb(255 255 255 / 0.5) 0%, transparent 55%),
    linear-gradient(
      180deg,
      #fdf2f5 0%,
      var(--color-blush, #fce8ed) 55%,
      var(--color-soft-rose, #f6d5de) 100%
    );
  box-shadow:
    0 14px 34px -24px rgb(185 110 133 / 0.55),
    inset 0 0 0 0.28rem rgb(255 255 255 / 0.22);
}

.garden::after {
  content: '';
  position: absolute;
  inset: auto 0 0 0;
  height: 2.1rem;
  background:
    radial-gradient(circle at 50% 100%, #8fae8b 0 0.6rem, transparent 0.61rem) 0 0 / 1.2rem 1rem
      repeat-x,
    linear-gradient(180deg, transparent 0 0.95rem, #8fae8b 0.95rem);
  pointer-events: none;
}

.garden-decor {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}

.sparkle {
  position: absolute;
  width: var(--sparkle-size, 0.45rem);
  height: var(--sparkle-size, 0.45rem);
  background: radial-gradient(circle, #fffdf7 0%, #ffeec4 60%, rgb(244 205 120 / 0) 100%);
  clip-path: polygon(50% 0%, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0% 50%, 39% 39%);
  opacity: var(--sparkle-opacity, 0.55);
  animation: sparkle-twinkle var(--sparkle-duration, 4.8s) ease-in-out var(--sparkle-delay, 0s)
    infinite;
}

.sparkle--1 {
  top: 8%;
  left: 34%;
  --sparkle-size: 0.55rem;
  --sparkle-opacity: 0.62;
  --sparkle-duration: 5.2s;
  --sparkle-delay: 0s;
}

.sparkle--2 {
  top: 22%;
  right: 34%;
  --sparkle-size: 0.42rem;
  --sparkle-opacity: 0.52;
  --sparkle-duration: 4.4s;
  --sparkle-delay: -1.6s;
}

.sparkle--3 {
  top: 6%;
  right: 10%;
  --sparkle-size: 0.34rem;
  --sparkle-opacity: 0.5;
  --sparkle-duration: 4.9s;
  --sparkle-delay: -2.4s;
}

.sparkle--4 {
  top: 38%;
  left: 8%;
  --sparkle-size: 0.32rem;
  --sparkle-opacity: 0.46;
  --sparkle-duration: 4.2s;
  --sparkle-delay: -3.1s;
}

.sparkle--5 {
  top: 26%;
  left: 57%;
  --sparkle-size: 0.34rem;
  --sparkle-opacity: 0.48;
  --sparkle-duration: 5.6s;
  --sparkle-delay: -0.9s;
}

.butterfly {
  position: absolute;
  width: 0.16rem;
  height: 0.5rem;
  border-radius: 999px;
  background: var(--butterfly-body, #f4cd78);
  opacity: 0.88;
  animation: butterfly-float var(--butterfly-duration, 9s) ease-in-out
    var(--butterfly-delay, 0s) infinite;
}

.butterfly::before,
.butterfly::after {
  content: '';
  position: absolute;
  top: 0.02rem;
  width: 0.78rem;
  height: 0.58rem;
  background:
    radial-gradient(circle at 35% 32%, rgb(255 255 255 / 0.65) 0, transparent 48%),
    var(--butterfly-wing, #f6b9c9);
}

.butterfly::before {
  right: 100%;
  border-radius: 100% 25% 75% 20%;
  transform-origin: 100% 55%;
  transform: rotate(-14deg);
}

.butterfly::after {
  left: 100%;
  border-radius: 25% 100% 20% 75%;
  transform-origin: 0 55%;
  transform: rotate(14deg);
}

.butterfly--1 {
  top: 15%;
  left: 17%;
  --butterfly-wing: #f6b9c9;
  --butterfly-body: #f4cd78;
  --butterfly-duration: 9.2s;
  --butterfly-delay: 0s;
}

.butterfly--2 {
  top: 36%;
  right: 14%;
  --butterfly-wing: #fff5e9;
  --butterfly-body: #f0a8bb;
  --butterfly-duration: 10.6s;
  --butterfly-delay: -3.6s;
}

.firefly {
  position: absolute;
  width: var(--firefly-size, 0.3rem);
  height: var(--firefly-size, 0.3rem);
  border-radius: 50%;
  background: radial-gradient(circle, #fff7d6 0%, #f4cd78 70%);
  box-shadow:
    0 0 0.35rem 0.08rem rgb(244 205 120 / 0.5),
    0 0 0.9rem 0.25rem rgb(244 205 120 / 0.2);
  animation: firefly-float var(--firefly-duration, 7s) ease-in-out
    var(--firefly-delay, 0s) infinite;
}

.firefly--1 {
  top: 18%;
  left: 8%;
  --firefly-size: 0.26rem;
  --firefly-duration: 6.8s;
  --firefly-delay: 0s;
}

.firefly--2 {
  top: 30%;
  left: 44%;
  --firefly-size: 0.22rem;
  --firefly-duration: 7.8s;
  --firefly-delay: -2.1s;
}

.firefly--3 {
  top: 13%;
  right: 22%;
  --firefly-size: 0.3rem;
  --firefly-duration: 8.4s;
  --firefly-delay: -3.4s;
}

.firefly--4 {
  top: 52%;
  left: 22%;
  --firefly-size: 0.24rem;
  --firefly-duration: 7.2s;
  --firefly-delay: -4.2s;
}

.firefly--5 {
  top: 46%;
  right: 10%;
  --firefly-size: 0.28rem;
  --firefly-duration: 7.6s;
  --firefly-delay: -1.2s;
}

@keyframes butterfly-float {
  0%,
  100% {
    transform: translate3d(0, 0, 0) rotate(-2.5deg);
  }
  50% {
    transform: translate3d(0.22rem, -0.34rem, 0) rotate(2.5deg);
  }
}

@keyframes firefly-float {
  0%,
  100% {
    opacity: 0.28;
    transform: translate3d(0, 0, 0);
  }
  50% {
    opacity: 0.72;
    transform: translate3d(0.22rem, -0.4rem, 0);
  }
}

@keyframes sparkle-twinkle {
  0%,
  100% {
    opacity: calc(var(--sparkle-opacity, 0.55) * 0.35);
    transform: scale(0.75);
  }
  50% {
    opacity: var(--sparkle-opacity, 0.55);
    transform: scale(1);
  }
}

.flower {
  position: relative;
  z-index: 1;
  flex: none;
  width: 2.6rem;
  height: var(--flower-height, 6rem);
  transform-origin: bottom center;
}

.flower--1 {
  --petal: #f6b9c9;
  --flower-height: 5.4rem;
  --bloom-delay: 0ms;
}

.flower--2 {
  --petal: #c07e94;
  --flower-height: 6.4rem;
  --bloom-delay: 110ms;
}

.flower--3 {
  --petal: #fff5e9;
  --flower-height: 7.2rem;
  --bloom-delay: 220ms;
}

.flower--4 {
  --petal: #f6b9c9;
  --flower-height: 6.6rem;
  --bloom-delay: 330ms;
}

.flower--5 {
  --petal: #c07e94;
  --flower-height: 5.5rem;
  --bloom-delay: 440ms;
}

.flower__stem {
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 0.16rem;
  height: calc(100% - 1.3rem);
  transform: translateX(-50%);
  border-radius: 999px;
  background: #8fae8b;
}

.flower__leaf {
  position: absolute;
  left: 50%;
  bottom: 1.35rem;
  width: 1.05rem;
  height: 0.5rem;
  background: #7fa07b;
  border-radius: 0 100% 0 100%;
  transform-origin: 0 50%;
  transform: rotate(-26deg);
}

.flower--2 .flower__leaf,
.flower--4 .flower__leaf {
  left: auto;
  right: 50%;
  border-radius: 100% 0 100% 0;
  transform-origin: 100% 50%;
  transform: rotate(26deg);
}

.flower__petals {
  position: absolute;
  top: 0.18rem;
  left: 50%;
  width: 0.95rem;
  height: 0.95rem;
  margin-left: -0.475rem;
  border-radius: 50%;
  transform-origin: 50% 50%;
  background: var(--petal, #f6b9c9);
  box-shadow:
    0.76rem 0.55rem 0 var(--petal, #f6b9c9),
    0.47rem 1.45rem 0 var(--petal, #f6b9c9),
    -0.47rem 1.45rem 0 var(--petal, #f6b9c9),
    -0.76rem 0.55rem 0 var(--petal, #f6b9c9);
}

.flower__center {
  position: absolute;
  top: 1.035rem;
  left: 50%;
  width: 0.84rem;
  height: 0.84rem;
  margin-left: -0.42rem;
  border-radius: 50%;
  transform-origin: 50% 50%;
  background: #f4cd78;
}

.garden--bloomed .flower__petals {
  animation: garden-bloom 900ms cubic-bezier(0.22, 1, 0.36, 1) var(--bloom-delay, 0ms) both;
}

.garden--bloomed .flower__center {
  animation: garden-center-pop 700ms cubic-bezier(0.22, 1, 0.36, 1)
    calc(var(--bloom-delay, 0ms) + 150ms) both;
}

.garden--bloomed .flower {
  animation: flower-sway 4.6s ease-in-out calc(var(--bloom-delay, 0ms) + 950ms) infinite;
}

@keyframes flower-sway {
  0%,
  100% {
    rotate: -1.6deg;
  }
  50% {
    rotate: 1.6deg;
  }
}

@keyframes garden-bloom {
  0% {
    transform: scale(0.72) rotate(-8deg);
  }

  55% {
    transform: scale(1.08) rotate(2deg);
  }

  100% {
    transform: scale(1) rotate(0deg);
  }
}

@keyframes garden-center-pop {
  0% {
    transform: scale(0.7);
  }

  60% {
    transform: scale(1.12);
  }

  100% {
    transform: scale(1);
  }
}

.garden-actions {
  display: flex;
  justify-content: center;
  margin-top: clamp(1.35rem, 4.5vw, 1.75rem);
}

.garden-button {
  max-width: 100%;
  padding: 0.85rem 1.75rem;
  border: none;
  border-radius: 999px;
  background: var(--color-dusty-rose, #b96e85);
  color: var(--color-ivory, #fff8f0);
  font-family: var(--font-body, sans-serif);
  font-size: clamp(0.95rem, 3.6vw, 1.05rem);
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: 0.01em;
  text-align: center;
  cursor: pointer;
  box-shadow: 0 6px 16px -8px rgb(99 46 69 / 0.45);
  transition:
    background-color 0.2s ease,
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.garden-button:hover {
  background: var(--color-burgundy, #632e45);
  transform: translateY(-1px);
  box-shadow: 0 10px 20px -10px rgb(99 46 69 / 0.55);
}

.garden-button:active {
  transform: translateY(0) scale(0.98);
}

.garden-button:focus-visible {
  outline: 2px solid var(--color-burgundy, #632e45);
  outline-offset: 3px;
}

.garden-message {
  max-width: 30rem;
  margin: clamp(1.35rem, 4.5vw, 1.75rem) auto 0;
  padding: clamp(1.5rem, 5vw, 2rem) clamp(1.25rem, 4vw, 2rem);
  border: 1px solid rgb(185 110 133 / 0.3);
  border-radius: 1.25rem;
  background: var(--color-ivory, #fff8f0);
  text-align: center;
  box-shadow: 0 10px 26px -18px rgb(99 46 69 / 0.4);
  animation: garden-message-in 650ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.garden-message__heart {
  position: relative;
  display: inline-block;
  width: 0.75rem;
  height: 0.75rem;
  margin-bottom: 0.95rem;
  background: var(--color-dusty-rose, #b96e85);
  transform: rotate(-45deg);
}

.garden-message__heart::before,
.garden-message__heart::after {
  content: '';
  position: absolute;
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 50%;
  background: inherit;
}

.garden-message__heart::before {
  top: -0.375rem;
  left: 0;
}

.garden-message__heart::after {
  top: 0;
  left: 0.375rem;
}

.garden-message__text {
  font-family: var(--font-display, serif);
  font-style: italic;
  font-size: clamp(1.05rem, 3.8vw, 1.25rem);
  line-height: 1.65;
  color: var(--color-burgundy, #632e45);
}

@keyframes garden-message-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .garden-title,
  .garden-subtitle,
  .garden-actions,
  .garden-message,
  .butterfly,
  .firefly,
  .sparkle,
  .garden--bloomed .flower,
  .garden--bloomed .flower__petals,
  .garden--bloomed .flower__center {
    animation: none;
  }

  .garden-button:hover,
  .garden-button:active {
    transform: none;
  }
}

@media (min-width: 640px) {
  .garden {
    padding: 2.75rem 1.75rem 1.25rem;
  }

  .flower {
    transform: scale(1.12);
    transform-origin: bottom center;
  }

  .garden-button {
    padding: 0.95rem 2.1rem;
  }
}
</style>
