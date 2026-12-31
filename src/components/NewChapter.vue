<script setup lang="ts">
import { Heart, Star } from 'lucide-vue-next';
import { vReveal } from '@/directives/reveal';

interface Wish {
  title: string;
  description: string;
  icon: 'heart' | 'star';
}

const wishes: Wish[] = [
  {
    title: 'More Happiness',
    description: 'May your days be filled with reasons to smile.',
    icon: 'heart',
  },
  {
    title: 'Good Health',
    description: 'May you always feel healthy, strong, and at peace.',
    icon: 'star',
  },
  {
    title: 'Your Dreams',
    description: 'May every little step bring you closer to your dreams.',
    icon: 'star',
  },
  {
    title: 'More Adventures',
    description: 'May life bring you beautiful places and memories.',
    icon: 'star',
  },
  {
    title: 'Endless Love',
    description: 'May you always feel loved, appreciated, and cherished.',
    icon: 'heart',
  },
];
</script>

<template>
  <section class="new-chapter bg-dreamy" aria-labelledby="new-chapter-title">
    <div class="new-chapter__inner">
      <header class="new-chapter__header">
        <h2 id="new-chapter-title" class="new-chapter__title">Our New Chapter</h2>
        <p class="new-chapter__subtitle">A new year, a thousand beautiful possibilities.</p>
        <div class="new-chapter__ornament" aria-hidden="true">
          <span class="new-chapter__ornament-line"></span>
          <Heart :size="15" :stroke-width="1.4" fill="currentColor" />
          <span class="new-chapter__ornament-line"></span>
        </div>
      </header>

      <ul class="wishes">
        <li
          v-for="wish in wishes"
          :key="wish.title"
          class="wishes__item"
          v-reveal="{ gate: true }"
        >
          <article class="wish-card">
            <span class="wish-card__decor" aria-hidden="true">
              <Star
                class="wish-card__decor-star"
                :size="13"
                :stroke-width="1.4"
                fill="currentColor"
              />
              <Heart
                class="wish-card__decor-heart"
                :size="11"
                :stroke-width="1.4"
                fill="currentColor"
              />
            </span>

            <span class="wish-card__icon" aria-hidden="true">
              <Heart
                v-if="wish.icon === 'heart'"
                :size="18"
                :stroke-width="1.5"
                fill="currentColor"
              />
              <Star
                v-else
                :size="18"
                :stroke-width="1.5"
                fill="currentColor"
              />
            </span>
            <h3 class="wish-card__title">{{ wish.title }}</h3>
            <p class="wish-card__description">{{ wish.description }}</p>
          </article>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.new-chapter {
  position: relative;
  overflow: hidden;
  padding: clamp(4rem, 11vw, 6.5rem) 1.5rem;
}

.new-chapter::before,
.new-chapter::after {
  content: '';
  position: absolute;
  border-radius: 9999px;
  pointer-events: none;
}

.new-chapter::before {
  top: -7rem;
  right: -6rem;
  width: 24rem;
  height: 24rem;
  background: radial-gradient(circle, rgb(246 213 222 / 0.5) 0%, transparent 68%);
}

.new-chapter::after {
  bottom: -8rem;
  left: -7rem;
  width: 26rem;
  height: 26rem;
  background: radial-gradient(circle, rgb(255 255 255 / 0.75) 0%, transparent 68%);
}

.new-chapter__inner {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 68rem;
  margin-inline: auto;
}

.new-chapter__header {
  max-width: 36rem;
  margin-inline: auto;
  text-align: center;
}

.new-chapter__title {
  font-family: var(--font-display);
  font-size: clamp(2.1rem, 8vw, 3.25rem);
  font-weight: 500;
  line-height: 1.12;
  color: var(--color-burgundy);
}

.new-chapter__subtitle {
  margin-top: 0.9rem;
  font-family: var(--font-body);
  font-size: clamp(0.98rem, 3.6vw, 1.1rem);
  line-height: 1.65;
  color: var(--color-burgundy);
  opacity: 0.72;
}

.new-chapter__ornament {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.7rem;
  margin-top: 1.35rem;
  color: var(--color-dusty-rose);
}

.new-chapter__ornament-line {
  width: clamp(2rem, 12vw, 3.25rem);
  height: 1px;
  background: linear-gradient(90deg, transparent, rgb(185 110 133 / 0.45));
}

.new-chapter__ornament-line:last-child {
  background: linear-gradient(90deg, rgb(185 110 133 / 0.45), transparent);
}

.wishes {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.15rem;
  margin-top: 2.75rem;
  padding: 0;
  list-style: none;
}

.wishes__item {
  display: flex;
  min-width: 0;
}

.wishes__item:nth-child(3n + 2) {
  --glow-x: 84%;
  --glow-y: 10%;
}

.wishes__item:nth-child(3n + 3) {
  --glow-x: 16%;
  --glow-y: 12%;
}

.wishes__item:nth-child(1) {
  --card-delay: 0ms;
}

.wishes__item:nth-child(2) {
  --card-delay: 110ms;
}

.wishes__item:nth-child(3) {
  --card-delay: 220ms;
}

.wishes__item:nth-child(4) {
  --card-delay: 330ms;
}

.wishes__item:nth-child(5) {
  --card-delay: 440ms;
}

.wish-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: clamp(1.9rem, 5.5vw, 2.35rem) 1.5rem clamp(1.8rem, 5vw, 2.1rem);
  text-align: center;
  border: 1px solid rgb(185 110 133 / 0.34);
  border-radius: 1.75rem;
  background:
    radial-gradient(110% 80% at var(--glow-x, 50%) var(--glow-y, 0%), rgb(255 255 255 / 0.92) 0%, transparent 60%),
    radial-gradient(90% 70% at 50% 110%, rgb(252 232 237 / 0.55) 0%, transparent 70%),
    linear-gradient(180deg, #fffdfa 0%, var(--color-ivory) 55%, #fdf5ef 100%);
  box-shadow:
    0 1px 2px rgb(99 46 69 / 0.04),
    0 10px 22px -14px rgb(185 110 133 / 0.28),
    0 24px 48px -30px rgb(99 46 69 / 0.22),
    inset 0 1px 0 rgb(255 255 255 / 0.85);
  animation: wish-card-rise 850ms cubic-bezier(0.22, 1, 0.36, 1) var(--card-delay, 0ms) both;
  animation-play-state: paused;
}

.wishes__item.is-revealed .wish-card {
  animation-play-state: running;
}

.wish-card::before {
  content: '';
  position: absolute;
  inset: 0.42rem;
  border: 1px solid rgb(185 110 133 / 0.14);
  border-radius: 1.35rem;
  pointer-events: none;
}

.wish-card__decor {
  position: absolute;
  inset: 0;
  pointer-events: none;
  color: var(--color-dusty-rose);
}

.wish-card__decor-star {
  position: absolute;
  top: 0.95rem;
  right: 1rem;
  opacity: 0.42;
  transform: rotate(12deg);
  animation: wish-star-twinkle 3.6s ease-in-out calc(var(--card-delay, 0ms) + 900ms) infinite;
}

.wish-card__decor-heart {
  position: absolute;
  bottom: 0.95rem;
  left: 1.05rem;
  opacity: 0.34;
  transform: rotate(-12deg);
  animation: wish-heart-pulse 3.2s ease-in-out calc(var(--card-delay, 0ms) + 1100ms) infinite;
}

.wish-card__icon {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 3.2rem;
  height: 3.2rem;
  border-radius: 9999px;
  color: var(--color-dusty-rose);
  background:
    radial-gradient(120% 120% at 30% 20%, rgb(255 255 255 / 0.98) 0%, transparent 55%),
    linear-gradient(160deg, #fffdfb 0%, var(--color-blush) 58%, var(--color-soft-rose) 100%);
  box-shadow:
    0 0 0 1px rgb(185 110 133 / 0.3),
    0 4px 12px -4px rgb(185 110 133 / 0.38),
    inset 0 1px 0 rgb(255 255 255 / 0.9);
}

.wish-card__icon::after {
  content: '';
  position: absolute;
  inset: -0.34rem;
  border: 1px solid rgb(185 110 133 / 0.16);
  border-radius: 9999px;
  pointer-events: none;
}

.wish-card__title {
  margin-top: 1.25rem;
  font-family: var(--font-display);
  font-style: italic;
  font-size: clamp(1.5rem, 4.8vw, 1.75rem);
  font-weight: 500;
  line-height: 1.18;
  letter-spacing: 0.01em;
  color: var(--color-burgundy);
}

.wish-card__title::after {
  content: '';
  display: block;
  width: 2.25rem;
  height: 1px;
  margin: 0.75rem auto 0;
  background: linear-gradient(90deg, transparent, rgb(185 110 133 / 0.55), transparent);
}

.wish-card__description {
  margin-top: 0.7rem;
  max-width: 17rem;
  font-family: var(--font-body);
  font-size: clamp(0.9rem, 3vw, 0.97rem);
  line-height: 1.7;
  color: var(--color-burgundy);
  opacity: 0.72;
  text-wrap: pretty;
}

@media (min-width: 640px) {
  .wishes {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
    margin-top: 3.25rem;
  }

  .wishes__item:last-child {
    grid-column: 1 / -1;
    justify-self: center;
    width: calc(50% - 0.75rem);
  }
}

@media (min-width: 1024px) {
  .wishes {
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 1.75rem;
  }

  .wishes__item {
    grid-column: span 2;
  }

  .wishes__item:nth-child(4) {
    grid-column: 2 / span 2;
  }

  .wishes__item:last-child {
    grid-column: span 2;
    width: auto;
    justify-self: stretch;
  }
}

@keyframes wish-card-rise {
  from {
    opacity: 0;
    transform: translate3d(0, 18px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes wish-star-twinkle {
  0%,
  100% {
    opacity: 0.38;
    transform: rotate(12deg) scale(0.94);
  }
  50% {
    opacity: 0.74;
    transform: rotate(12deg) scale(1.08);
  }
}

@keyframes wish-heart-pulse {
  0%,
  100% {
    opacity: 0.32;
    transform: rotate(-12deg) scale(1);
  }
  50% {
    opacity: 0.58;
    transform: rotate(-12deg) scale(1.1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .wish-card,
  .wish-card__decor-star,
  .wish-card__decor-heart {
    animation: none;
  }
}
</style>
