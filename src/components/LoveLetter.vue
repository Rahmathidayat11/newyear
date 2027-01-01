<script setup lang="ts">
import { Heart } from 'lucide-vue-next';
import { vReveal } from '@/directives/reveal';

const greeting = 'Happy New Year,';

const paragraphs = [
  "I write this on the first day of 2027, and still can't quite believe how this year started. Today I woke up knowing what I previously only dared to hope for. It's official, you are mine, and I am yours.",
  "I still remember how this all started. September, when we first met, a meeting I never expected would quietly change the rhythm of my day. Then October came, and I finally found the courage to tell you what I had been holding back. And now, at the turn of the year, you give me the answer I've been waiting for. Thank you for choosing me just as the new year was starting, as if the calendar itself was giving its blessing.",
  "In this new year, I don't expect excessive things. It's enough that you stay healthy, your days are softer than the previous year, and you remain the person who is sensitive to the little things, who likes to write, who makes other people feel seen. And if I can wish for more, let me be the one who stays by your side, accompanying every season that comes.",
];

const closing = 'Happy New Year,';
const signature = 'my darling.';
</script>

<template>
  <section class="love-letter bg-soft-pink" aria-labelledby="love-letter-title">
    <div class="love-letter__inner">
      <header class="love-letter__header">
        <h2 id="love-letter-title" class="love-letter__title">A Letter for You</h2>
      </header>

      <article class="letter-paper" v-reveal="{ gate: true }">
        <div class="letter-frame" aria-hidden="true">
          <span class="letter-corner letter-corner--tl"></span>
          <span class="letter-corner letter-corner--tr"></span>
          <span class="letter-corner letter-corner--bl"></span>
          <span class="letter-corner letter-corner--br"></span>
        </div>

        <div class="letter-ornament" aria-hidden="true">
          <span class="letter-ornament__line"></span>
          <span class="letter-ornament__heart">
            <Heart :size="18" :stroke-width="1.4" fill="currentColor" />
          </span>
          <span class="letter-ornament__line"></span>
        </div>

        <p class="letter-greeting" v-reveal>{{ greeting }}</p>

        <p
          v-for="(paragraph, index) in paragraphs"
          :key="paragraph"
          class="letter-paragraph"
          v-reveal="{ variant: 'up', delay: 80 + index * 70 }"
        >
          {{ paragraph }}
        </p>

        <div class="letter-signoff" v-reveal="{ variant: 'up', delay: 120 }">
          <p class="letter-closing">{{ closing }}</p>
          <p class="letter-signature">{{ signature }}</p>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.love-letter {
  padding: clamp(4rem, 11vw, 6.5rem) 1.5rem;
}

.love-letter__inner {
  width: 100%;
  max-width: 44rem;
  margin-inline: auto;
}

.love-letter__header {
  text-align: center;
}

.love-letter__title {
  font-family: var(--font-display);
  font-size: clamp(2.1rem, 8vw, 3.25rem);
  font-weight: 500;
  line-height: 1.12;
  color: var(--color-burgundy);
}

.letter-paper {
  position: relative;
  margin-top: 2.5rem;
  padding: clamp(2.35rem, 8.5vw, 3.9rem) clamp(1.55rem, 7vw, 3.5rem);
  border: 1px solid rgb(185 110 133 / 0.28);
  border-radius: 1.75rem;
  background-color: var(--color-ivory);
  background-image:
    radial-gradient(120% 85% at 50% 0%, rgb(255 255 255 / 0.9) 0%, transparent 58%),
    radial-gradient(115% 115% at 50% 46%, transparent 60%, rgb(185 110 133 / 0.08) 100%),
    radial-gradient(circle, rgb(185 110 133 / 0.065) 0.5px, transparent 0.9px),
    repeating-linear-gradient(0deg, rgb(185 110 133 / 0.03) 0 1px, transparent 1px 6px),
    repeating-linear-gradient(90deg, rgb(185 110 133 / 0.02) 0 1px, transparent 1px 9px),
    linear-gradient(180deg, #fffdfa 0%, var(--color-ivory) 52%, #fdf3eb 100%);
  background-size: auto, auto, 7px 7px, auto, auto, auto;
  box-shadow:
    0 1px 2px rgb(99 46 69 / 0.05),
    0 8px 18px -12px rgb(185 110 133 / 0.28),
    0 24px 44px -24px rgb(185 110 133 / 0.38),
    0 44px 72px -38px rgb(99 46 69 / 0.24);
  animation: letter-paper-in 900ms cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-play-state: paused;
}

.letter-paper.is-revealed {
  animation-play-state: running;
}

.letter-frame {
  position: absolute;
  inset: clamp(0.65rem, 2.6vw, 0.9rem);
  border: 1px solid rgb(185 110 133 / 0.32);
  border-radius: 1.15rem;
  pointer-events: none;
}

.letter-frame::before {
  content: '';
  position: absolute;
  inset: 0.3rem;
  border: 1px solid rgb(185 110 133 / 0.14);
  border-radius: 0.88rem;
}

.letter-corner {
  position: absolute;
  width: clamp(1.2rem, 4.2vw, 1.6rem);
  height: clamp(1.2rem, 4.2vw, 1.6rem);
  color: var(--color-dusty-rose);
  opacity: 0.6;
}

.letter-corner::after {
  content: '';
  position: absolute;
  width: 0.26rem;
  height: 0.26rem;
  border-radius: 9999px;
  background: currentColor;
}

.letter-corner--tl {
  top: -1px;
  left: -1px;
  border-top: 1.5px solid currentColor;
  border-left: 1.5px solid currentColor;
  border-top-left-radius: 1.05rem;
}

.letter-corner--tl::after {
  right: 0;
  bottom: 0;
}

.letter-corner--tr {
  top: -1px;
  right: -1px;
  border-top: 1.5px solid currentColor;
  border-right: 1.5px solid currentColor;
  border-top-right-radius: 1.05rem;
}

.letter-corner--tr::after {
  left: 0;
  bottom: 0;
}

.letter-corner--bl {
  bottom: -1px;
  left: -1px;
  border-bottom: 1.5px solid currentColor;
  border-left: 1.5px solid currentColor;
  border-bottom-left-radius: 1.05rem;
}

.letter-corner--bl::after {
  top: 0;
  right: 0;
}

.letter-corner--br {
  bottom: -1px;
  right: -1px;
  border-bottom: 1.5px solid currentColor;
  border-right: 1.5px solid currentColor;
  border-bottom-right-radius: 1.05rem;
}

.letter-corner--br::after {
  top: 0;
  left: 0;
}

.letter-ornament {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
}

.letter-ornament__line {
  width: clamp(2rem, 12vw, 3.5rem);
  height: 1px;
  background: linear-gradient(90deg, transparent, rgb(185 110 133 / 0.45));
}

.letter-ornament__line:last-child {
  background: linear-gradient(90deg, rgb(185 110 133 / 0.45), transparent);
}

.letter-ornament__heart {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 9999px;
  color: var(--color-dusty-rose);
  background: linear-gradient(155deg, var(--color-blush) 0%, var(--color-soft-rose) 100%);
  box-shadow:
    0 2px 8px -2px rgb(185 110 133 / 0.3),
    inset 0 0 0 1px rgb(255 255 255 / 0.65);
  animation: letter-heart-pulse 3.4s ease-in-out 900ms infinite;
}

.letter-greeting {
  margin-top: clamp(1.65rem, 5.5vw, 2rem);
  font-family: var(--font-script);
  font-size: clamp(2rem, 6.5vw, 2.6rem);
  line-height: 1.3;
  color: var(--color-dusty-rose);
}

.letter-paragraph {
  margin-top: clamp(1.2rem, 4.5vw, 1.5rem);
  font-family: var(--font-display);
  font-size: clamp(1.1rem, 4.3vw, 1.3rem);
  line-height: 1.85;
  color: var(--color-burgundy);
  text-wrap: pretty;
}

.letter-signoff {
  margin-top: clamp(2.1rem, 6.5vw, 2.6rem);
}

.letter-closing {
  font-family: var(--font-display);
  font-style: italic;
  font-size: clamp(1.12rem, 4.3vw, 1.32rem);
  line-height: 1.6;
  color: var(--color-burgundy);
  opacity: 0.86;
}

.letter-signature {
  position: relative;
  display: inline-block;
  margin-top: 0.35rem;
  padding: 0 0.4rem 0.7rem;
  font-family: var(--font-script);
  font-size: clamp(2.5rem, 9vw, 3.2rem);
  line-height: 1.2;
  color: var(--color-dusty-rose);
  transform: rotate(-2.5deg);
  transform-origin: left bottom;
  text-shadow: 0 1px 0 rgb(255 255 255 / 0.6);
  animation: letter-signature-in 800ms cubic-bezier(0.22, 1, 0.36, 1) 1150ms both;
}

.letter-signature::after {
  content: '';
  position: absolute;
  left: 0.25rem;
  right: 0.5rem;
  bottom: 0.28rem;
  height: 0.42rem;
  border-bottom: 1.5px solid rgb(185 110 133 / 0.45);
  border-radius: 50%;
  pointer-events: none;
}

@media (min-width: 640px) {
  .letter-paragraph {
    line-height: 1.95;
  }
}

@keyframes letter-paper-in {
  from {
    opacity: 0;
    transform: translate3d(0, 22px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes letter-heart-pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.08);
  }
}

@keyframes letter-signature-in {
  from {
    opacity: 0;
    transform: translate3d(0, 8px, 0) rotate(-2.5deg);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0) rotate(-2.5deg);
  }
}

</style>
