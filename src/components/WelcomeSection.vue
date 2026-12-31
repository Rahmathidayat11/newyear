<script setup lang="ts">
import { Heart } from 'lucide-vue-next';
</script>

<template>
  <section class="welcome-section bg-dreamy" aria-labelledby="welcome-title">
    <div class="welcome-decor" aria-hidden="true">
      <div class="blur-decoration welcome-glow welcome-glow--one"></div>
      <div class="blur-decoration welcome-glow welcome-glow--two"></div>

      <span class="deco-heart deco-heart--one"></span>
      <span class="deco-heart deco-heart--two"></span>
      <span class="deco-heart deco-heart--three"></span>
      <span class="deco-heart deco-heart--four"></span>

      <span class="deco-dot deco-dot--one"></span>
      <span class="deco-dot deco-dot--two"></span>
      <span class="deco-dot deco-dot--three"></span>
      <span class="deco-dot deco-dot--four"></span>
    </div>

    <div class="welcome-section__content">
      <Heart
        class="welcome-heart"
        :size="22"
        :stroke-width="1.5"
        fill="currentColor"
        aria-hidden="true"
      />

      <h1 id="welcome-title" class="welcome-heading">
        A New Year,
        <span class="welcome-heading__accent">Still You</span>
      </h1>

      <p class="welcome-subtitle">
        Another year, another chapter, and still my favorite person.
      </p>
    </div>
  </section>
</template>

<style scoped>
.welcome-section {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 100dvh;
  padding: 4rem 1.5rem;
  overflow: hidden;
}

.welcome-section__content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 38rem;
  text-align: center;
}

.welcome-heart {
  margin-bottom: 1.5rem;
  color: var(--color-dusty-rose);
  filter: drop-shadow(0 4px 8px rgb(99 46 69 / 0.2));
  transform-box: fill-box;
  transform-origin: center;
  animation: welcome-heart-in 600ms cubic-bezier(0.22, 1, 0.36, 1) 560ms both;
}

.welcome-heading {
  font-family: var(--font-display);
  font-size: clamp(2.6rem, 11vw, 4.75rem);
  font-weight: 500;
  line-height: 1.08;
  color: var(--color-burgundy);
  animation: welcome-rise 700ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.welcome-heading__accent {
  display: block;
  font-style: italic;
  color: var(--color-dusty-rose);
}

.welcome-subtitle {
  max-width: 30rem;
  margin-top: 1.5rem;
  font-family: var(--font-body);
  font-size: clamp(1rem, 3.8vw, 1.15rem);
  line-height: 1.7;
  color: var(--color-burgundy);
  opacity: 0.78;
  animation: welcome-rise-soft 650ms cubic-bezier(0.22, 1, 0.36, 1) 280ms both;
}

/* ---------- Decorative layer (behind content, non-interactive) ---------- */

.welcome-decor {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

/* Soft blurred pink light effects */
.welcome-glow {
  animation: welcome-glow-drift var(--glow-duration, 16s) ease-in-out infinite;
  animation-delay: var(--glow-delay, 0s);
}

.welcome-glow--one {
  --deco-size: 24rem;
  --deco-color: var(--color-soft-rose);
  --deco-opacity: 0.7;
  --deco-blur: 56px;
  --glow-duration: 16s;
  --glow-delay: 0s;
  top: -9%;
  left: -18%;
}

.welcome-glow--two {
  --deco-size: 28rem;
  --deco-color: var(--color-dusty-rose);
  --deco-opacity: 0.14;
  --deco-blur: 60px;
  --glow-duration: 20s;
  --glow-delay: -7s;
  right: -22%;
  bottom: -12%;
}

/* Small floating hearts, drawn with pure CSS */
.deco-heart {
  --heart-size: 0.95rem;
  --float-rotate: -45deg;
  --float-duration: 7s;
  --float-delay: 0s;
  position: absolute;
  width: var(--heart-size);
  height: var(--heart-size);
  background-color: var(--color-dusty-rose);
  opacity: 0.24;
  transform: rotate(var(--float-rotate));
  animation: welcome-float var(--float-duration) ease-in-out infinite;
  animation-delay: var(--float-delay);
}

.deco-heart::before,
.deco-heart::after {
  content: '';
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background-color: inherit;
}

.deco-heart::before {
  top: -50%;
  left: 0;
}

.deco-heart::after {
  top: 0;
  left: 50%;
}

.deco-heart--one {
  --heart-size: 1.05rem;
  --float-duration: 7.5s;
  --float-delay: -0.8s;
  top: 23%;
  left: 12%;
}

.deco-heart--two {
  --heart-size: 0.78rem;
  --float-rotate: -38deg;
  --float-duration: 6.2s;
  --float-delay: -2.6s;
  top: 30%;
  right: 13%;
  opacity: 0.2;
}

.deco-heart--three {
  --heart-size: 0.68rem;
  --float-rotate: -52deg;
  --float-duration: 8.4s;
  --float-delay: -4.1s;
  bottom: 25%;
  left: 17%;
  opacity: 0.22;
}

.deco-heart--four {
  --heart-size: 0.85rem;
  --float-rotate: -48deg;
  --float-duration: 6.8s;
  --float-delay: -5.4s;
  right: 19%;
  bottom: 21%;
  opacity: 0.18;
}

/* Tiny glowing dots */
.deco-dot {
  --dot-size: 0.4rem;
  --dot-opacity: 0.6;
  --float-duration: 6.5s;
  --float-delay: 0s;
  --twinkle-duration: 4s;
  --twinkle-delay: 0s;
  position: absolute;
  width: var(--dot-size);
  height: var(--dot-size);
  border-radius: 9999px;
  background: radial-gradient(
    circle,
    rgb(255 255 255 / 0.95) 0%,
    var(--color-soft-rose) 55%,
    transparent 75%
  );
  box-shadow: 0 0 10px 2px rgb(246 213 222 / 0.55);
  opacity: var(--dot-opacity);
  animation:
    welcome-float var(--float-duration) ease-in-out infinite,
    welcome-twinkle var(--twinkle-duration) ease-in-out infinite;
  animation-delay: var(--float-delay), var(--twinkle-delay);
}

.deco-dot--one {
  top: 17%;
  left: 24%;
  --dot-size: 0.34rem;
  --float-duration: 6.5s;
  --float-delay: -1.2s;
  --twinkle-duration: 3.8s;
  --twinkle-delay: -0.4s;
}

.deco-dot--two {
  top: 38%;
  right: 10%;
  --dot-size: 0.3rem;
  --dot-opacity: 0.45;
  --float-duration: 7.2s;
  --float-delay: -3s;
  --twinkle-duration: 4.6s;
  --twinkle-delay: -1.8s;
}

.deco-dot--three {
  bottom: 30%;
  left: 9%;
  --dot-size: 0.36rem;
  --float-duration: 5.8s;
  --float-delay: -0.6s;
  --twinkle-duration: 3.4s;
  --twinkle-delay: -2.2s;
}

.deco-dot--four {
  right: 26%;
  bottom: 16%;
  --float-duration: 6.8s;
  --float-delay: -4.2s;
  --twinkle-duration: 4.2s;
  --twinkle-delay: -1.1s;
  --dot-opacity: 0.5;
}

@keyframes welcome-float {
  0%,
  100% {
    transform: translate3d(0, 0, 0) rotate(var(--float-rotate, 0deg));
  }
  50% {
    transform: translate3d(0, -0.75rem, 0) rotate(var(--float-rotate, 0deg));
  }
}

@keyframes welcome-twinkle {
  0%,
  100% {
    opacity: var(--dot-opacity, 0.6);
  }
  50% {
    opacity: calc(var(--dot-opacity, 0.6) * 0.35);
  }
}

@keyframes welcome-glow-drift {
  0%,
  100% {
    transform: translate3d(0, 0, 0);
  }
  50% {
    transform: translate3d(0, -1.5rem, 0);
  }
}

/* ---------- Entrance animations (heading 0s, subtitle 0.28s, heart 0.56s; ends at 1.16s) ---------- */

@keyframes welcome-rise {
  from {
    opacity: 0;
    transform: translate3d(0, 14px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes welcome-rise-soft {
  from {
    opacity: 0;
    transform: translate3d(0, 12px, 0);
  }
  to {
    opacity: 0.78;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes welcome-heart-in {
  0% {
    opacity: 0;
    transform: scale(0.6);
  }
  60% {
    opacity: 1;
    transform: scale(1.04);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .welcome-heart,
  .welcome-heading,
  .welcome-subtitle,
  .welcome-glow,
  .deco-heart,
  .deco-dot {
    animation: none;
  }
}
</style>
