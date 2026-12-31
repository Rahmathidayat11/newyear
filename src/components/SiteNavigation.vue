<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { Heart, Menu, X } from 'lucide-vue-next';

interface NavLink {
  id: string;
  label: string;
}

const links: NavLink[] = [
  { id: 'welcome', label: 'Welcome' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'little-things', label: 'Little Things' },
  { id: 'letter', label: 'Letter' },
  { id: 'new-chapter', label: 'New Chapter' },
  { id: 'garden', label: 'Garden' },
  { id: 'final', label: 'Finale' },
];

const DESKTOP_BREAKPOINT = 880;

const navEl = ref<HTMLElement | null>(null);
const activeId = ref(links[0].id);
const isMenuOpen = ref(false);

let scrollFrame = 0;

function handleNavigate(id: string) {
  activeId.value = id;
  isMenuOpen.value = false;
}

function updateActiveFromScroll() {
  scrollFrame = 0;

  const doc = document.documentElement;
  const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 2;

  if (atBottom) {
    activeId.value = links[links.length - 1].id;
    return;
  }

  const marker = window.innerHeight * 0.4;
  let current = links[0].id;
  let bestTop = Number.NEGATIVE_INFINITY;

  for (const link of links) {
    const el = document.getElementById(link.id);
    if (!el) continue;

    const top = el.getBoundingClientRect().top;
    if (top <= marker && top > bestTop) {
      bestTop = top;
      current = link.id;
    }
  }

  activeId.value = current;
}

function scheduleActiveUpdate() {
  if (scrollFrame) return;
  scrollFrame = window.requestAnimationFrame(updateActiveFromScroll);
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') isMenuOpen.value = false;
}

function handleOutsidePointer(event: PointerEvent) {
  if (!isMenuOpen.value) return;

  const root = navEl.value;
  if (root && !root.contains(event.target as Node)) isMenuOpen.value = false;
}

function handleResize() {
  if (isMenuOpen.value && window.innerWidth >= DESKTOP_BREAKPOINT) isMenuOpen.value = false;
  scheduleActiveUpdate();
}

onMounted(() => {
  updateActiveFromScroll();
  window.addEventListener('scroll', scheduleActiveUpdate, { passive: true });
  window.addEventListener('resize', handleResize);
  window.addEventListener('keydown', handleKeydown);
  document.addEventListener('pointerdown', handleOutsidePointer);
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', scheduleActiveUpdate);
  window.removeEventListener('resize', handleResize);
  window.removeEventListener('keydown', handleKeydown);
  document.removeEventListener('pointerdown', handleOutsidePointer);

  if (scrollFrame) {
    window.cancelAnimationFrame(scrollFrame);
    scrollFrame = 0;
  }
});
</script>

<template>
  <header ref="navEl" class="site-nav">
    <nav class="site-nav__inner" aria-label="Section navigation">
      <a
        class="site-nav__brand"
        href="#welcome"
        aria-label="Back to the top of the page"
        @click="handleNavigate('welcome')"
      >
        <Heart
          class="site-nav__brand-icon"
          :size="17"
          :stroke-width="1.5"
          fill="currentColor"
          aria-hidden="true"
        />
        <span class="site-nav__brand-text" aria-hidden="true">Still You</span>
      </a>

      <button
        type="button"
        class="site-nav__toggle"
        :aria-expanded="isMenuOpen"
        aria-controls="site-nav-menu"
        :aria-label="isMenuOpen ? 'Close section menu' : 'Open section menu'"
        @click="isMenuOpen = !isMenuOpen"
      >
        <X v-if="isMenuOpen" :size="19" :stroke-width="1.75" aria-hidden="true" />
        <Menu v-else :size="19" :stroke-width="1.75" aria-hidden="true" />
      </button>

      <ul
        id="site-nav-menu"
        class="site-nav__list"
        :class="{ 'site-nav__list--open': isMenuOpen }"
      >
        <li v-for="link in links" :key="link.id" class="site-nav__item">
          <a
            :href="`#${link.id}`"
            class="site-nav__link"
            :class="{ 'site-nav__link--active': activeId === link.id }"
            :aria-current="activeId === link.id ? 'location' : undefined"
            @click="handleNavigate(link.id)"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
.site-nav {
  position: fixed;
  top: calc(clamp(0.65rem, 2vw, 1rem) + env(safe-area-inset-top, 0px));
  left: 50%;
  z-index: 45;
  width: min(calc(100% - 1.5rem), 58rem);
  transform: translateX(-50%);
  pointer-events: none;
  font-family: var(--font-body, sans-serif);
}

.site-nav__inner {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.3rem 0.35rem 0.3rem 0.8rem;
  border: 1px solid rgb(185 110 133 / 0.24);
  border-radius: 9999px;
  background: color-mix(in srgb, var(--color-ivory, #fff8f0) 93%, transparent);
  box-shadow:
    0 10px 26px -16px rgb(99 46 69 / 0.4),
    0 2px 6px rgb(99 46 69 / 0.08);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  pointer-events: auto;
  animation: site-nav-in 600ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes site-nav-in {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.site-nav__brand {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  flex: none;
  min-height: 2.25rem;
  padding: 0.2rem 0.5rem 0.2rem 0.2rem;
  border-radius: 9999px;
  color: var(--color-dusty-rose, #b96e85);
  text-decoration: none;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.site-nav__brand:hover {
  color: var(--color-burgundy, #632e45);
  background: color-mix(in srgb, var(--color-blush, #fce8ed) 70%, transparent);
}

.site-nav__brand:focus-visible {
  outline: 2px solid var(--color-burgundy, #632e45);
  outline-offset: 3px;
}

.site-nav__brand-icon {
  display: block;
  flex: none;
  color: var(--color-dusty-rose, #b96e85);
}

.site-nav__brand-text {
  font-family: var(--font-script, cursive);
  font-size: 1.55rem;
  line-height: 1;
  transform: translateY(-1px);
  white-space: nowrap;
}

.site-nav__toggle {
  display: none;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  border: 1px solid rgb(185 110 133 / 0.32);
  border-radius: 50%;
  background: var(--color-dusty-rose, #b96e85);
  color: var(--color-ivory, #fff8f0);
  cursor: pointer;
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.site-nav__toggle:hover {
  background: var(--color-burgundy, #632e45);
}

.site-nav__toggle:active {
  transform: scale(0.95);
}

.site-nav__toggle:focus-visible {
  outline: 2px solid var(--color-burgundy, #632e45);
  outline-offset: 3px;
}

.site-nav__list {
  display: flex;
  align-items: center;
  gap: 0.1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.site-nav__item {
  min-width: 0;
}

.site-nav__link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.25rem;
  padding: 0.35rem 0.7rem;
  border-radius: 9999px;
  color: var(--color-burgundy, #632e45);
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
  opacity: 0.72;
  transition: opacity 0.2s ease, background-color 0.2s ease, color 0.2s ease;
}

.site-nav__link:hover {
  opacity: 1;
  background: color-mix(in srgb, var(--color-blush, #fce8ed) 80%, transparent);
}

.site-nav__link:focus-visible {
  outline: 2px solid var(--color-burgundy, #632e45);
  outline-offset: 2px;
}

.site-nav__link--active {
  opacity: 1;
  color: var(--color-ivory, #fff8f0);
  background: var(--color-dusty-rose, #b96e85);
}

.site-nav__link--active:hover {
  background: var(--color-burgundy, #632e45);
}

@media (max-width: 879px) {
  .site-nav__inner {
    padding: 0.3rem 0.35rem 0.3rem 0.7rem;
  }

  .site-nav__toggle {
    display: inline-flex;
  }

  .site-nav__list {
    position: absolute;
    top: calc(100% + 0.5rem);
    right: 0;
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: 0.15rem;
    width: min(17rem, 100%);
    max-height: min(70dvh, 26rem);
    overflow-y: auto;
    padding: 0.45rem;
    border: 1px solid rgb(185 110 133 / 0.24);
    border-radius: 1.35rem;
    background: color-mix(in srgb, var(--color-ivory, #fff8f0) 97%, transparent);
    box-shadow:
      0 18px 40px -24px rgb(99 46 69 / 0.45),
      0 3px 10px rgb(99 46 69 / 0.1);
    animation: site-menu-in 220ms ease-out both;
  }

  .site-nav__list--open {
    display: flex;
  }

  .site-nav__link {
    justify-content: flex-start;
    width: 100%;
    min-height: 2.75rem;
    padding: 0.55rem 0.9rem;
    font-size: 0.95rem;
    text-align: left;
    opacity: 0.85;
  }
}

@keyframes site-menu-in {
  from {
    opacity: 0;
    transform: translateY(-6px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .site-nav__inner,
  .site-nav__list {
    animation: none;
  }

  .site-nav__brand,
  .site-nav__toggle,
  .site-nav__link {
    transition: none;
  }

  .site-nav__toggle:active {
    transform: none;
  }
}
</style>
