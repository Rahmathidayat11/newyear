<script setup lang="ts">
import { Heart } from 'lucide-vue-next';
import { vReveal } from '@/directives/reveal';

interface LittleThing {
  title: string;
  description: string;
}

const littleThings: LittleThing[] = [
  {
    title: 'Your Smile',
    description: 'A little light that makes ordinary days feel special.',
  },
  {
    title: 'Your Kindness',
    description: 'The warmth you share without even realizing it.',
  },
  {
    title: 'Your Laugh',
    description: 'One of my favorite sounds in the world.',
  },
  {
    title: 'Simply You',
    description: 'There is something special about everything you are.',
  },
];
</script>

<template>
  <section class="little-things bg-ivory" aria-labelledby="little-things-title">
    <div class="little-things__inner">
      <header class="little-things__header">
        <h2 id="little-things-title" class="little-things__title">
          Little Things About You
        </h2>
        <p class="little-things__subtitle">
          The little details that make you, you.
        </p>
      </header>

      <ul class="little-things__grid">
        <li
          v-for="(thing, index) in littleThings"
          :key="thing.title"
          class="little-things__item"
          v-reveal="{ gate: true }"
        >
          <article class="little-card" :class="`little-card--${index + 1}`">
            <span class="little-card__icon" aria-hidden="true">
              <Heart
                class="little-card__heart"
                :size="28"
                :stroke-width="1.35"
                fill="currentColor"
              />
            </span>
            <h3 class="little-card__title">{{ thing.title }}</h3>
            <p class="little-card__description">{{ thing.description }}</p>
          </article>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.little-things {
  padding: clamp(4rem, 11vw, 6.5rem) 1.5rem;
}

.little-things__inner {
  width: 100%;
  max-width: 68rem;
  margin-inline: auto;
}

.little-things__header {
  max-width: 36rem;
  margin-inline: auto;
  text-align: center;
}

.little-things__title {
  font-family: var(--font-display);
  font-size: clamp(2.1rem, 8vw, 3.25rem);
  font-weight: 500;
  line-height: 1.12;
  color: var(--color-burgundy);
}

.little-things__subtitle {
  margin-top: 0.9rem;
  font-family: var(--font-body);
  font-size: clamp(0.98rem, 3.6vw, 1.1rem);
  line-height: 1.65;
  color: var(--color-burgundy);
  opacity: 0.72;
}

.little-things__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
  margin-top: 2.75rem;
  padding: 0;
  list-style: none;
}

.little-things__item {
  min-width: 0;
}

.little-card {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  padding: clamp(1.75rem, 5vw, 2.1rem) 1.5rem;
  text-align: center;
  border: 1px solid rgb(185 110 133 / 0.28);
  border-radius: 1.75rem;
  background:
    radial-gradient(
      circle at var(--glow-x, 50%) var(--glow-y, 0%),
      rgb(252 232 237 / 0.7) 0%,
      transparent 60%
    ),
    linear-gradient(180deg, rgb(255 252 247 / 0.98) 0%, var(--color-ivory) 100%);
  box-shadow:
    0 1px 2px rgb(185 110 133 / 0.08),
    0 10px 24px -16px rgb(185 110 133 / 0.35);
  animation: little-card-rise 850ms cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: var(--card-delay, 0ms);
  animation-play-state: paused;
  transition:
    translate 320ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 320ms ease;
}

.little-things__item.is-revealed .little-card {
  animation-play-state: running;
}

@media (hover: hover) {
  .little-card:hover {
    translate: 0 -5px;
    box-shadow:
      0 2px 4px rgb(185 110 133 / 0.1),
      0 16px 32px -18px rgb(185 110 133 / 0.45);
  }
}

.little-card::after {
  content: '';
  position: absolute;
  top: 1rem;
  right: 1rem;
  pointer-events: none;
}

.little-card--1 {
  --glow-x: 18%;
  --glow-y: 12%;
  --card-delay: 0ms;
}

.little-card--1::after {
  top: -1.4rem;
  right: -1.4rem;
  width: 3.8rem;
  height: 3.8rem;
  border: 1px solid rgb(185 110 133 / 0.22);
  border-radius: 9999px;
}

.little-card--2 {
  --glow-x: 82%;
  --glow-y: 10%;
  --card-delay: 120ms;
}

.little-card--2::after {
  width: 1.9rem;
  height: 1.9rem;
  background-image: radial-gradient(
    circle,
    rgb(185 110 133 / 0.38) 1.3px,
    transparent 1.9px
  );
  background-size: 0.62rem 0.62rem;
}

.little-card--3 {
  --glow-x: 50%;
  --glow-y: 100%;
  --card-delay: 240ms;
}

.little-card--3::after {
  top: 1.2rem;
  right: 1.2rem;
  width: 0.7rem;
  height: 0.7rem;
  border: 1px solid rgb(185 110 133 / 0.35);
  border-radius: 0.15rem;
  transform: rotate(45deg);
}

.little-card--4 {
  --glow-x: 15%;
  --glow-y: 88%;
  --card-delay: 360ms;
}

.little-card--4::after {
  width: 1.15rem;
  height: 1.15rem;
  border: 1px dashed rgb(185 110 133 / 0.38);
  border-radius: 9999px;
}

.little-card__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 3.6rem;
  height: 3.6rem;
  border-radius: 9999px;
  color: var(--color-dusty-rose);
  background: linear-gradient(155deg, var(--color-blush) 0%, var(--color-soft-rose) 100%);
  box-shadow:
    0 3px 10px -3px rgb(185 110 133 / 0.32),
    0 0 0 1px rgb(185 110 133 / 0.16),
    inset 0 0 0 1px rgb(255 255 255 / 0.65);
}

.little-card__heart {
  transform-origin: center;
  animation: little-heart-pulse 3.6s ease-in-out infinite;
  animation-delay: var(--card-delay, 0ms);
}

.little-card__title {
  margin-top: 1.3rem;
  font-family: var(--font-display);
  font-size: clamp(1.45rem, 4.6vw, 1.7rem);
  font-weight: 500;
  line-height: 1.2;
  color: var(--color-burgundy);
}

.little-card__description {
  margin-top: 0.85rem;
  max-width: 17rem;
  font-family: var(--font-body);
  font-size: clamp(0.9rem, 3vw, 0.97rem);
  line-height: 1.65;
  color: var(--color-burgundy);
  opacity: 0.72;
}

@keyframes little-card-rise {
  from {
    opacity: 0;
    transform: translate3d(0, 16px, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes little-heart-pulse {
  0%,
  100% {
    transform: scale(1);
  }

  50% {
    transform: scale(1.08);
  }
}

@media (min-width: 640px) {
  .little-things__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
    margin-top: 3.25rem;
  }
}

@media (min-width: 1024px) {
  .little-things__grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .little-card {
    padding: 2rem 1.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .little-card,
  .little-card__heart {
    animation: none;
  }

  .little-card:hover {
    translate: none;
  }
}
</style>
