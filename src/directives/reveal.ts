import type { Directive } from 'vue';

export type RevealVariant = 'up' | 'down' | 'left' | 'right' | 'scale' | 'blur' | 'fade';

export interface RevealOptions {
  /** Stagger delay in milliseconds. */
  delay?: number;
  /** Entrance style, defaults to "up". Ignored when `gate` is true. */
  variant?: RevealVariant;
  /**
   * Gate mode: only toggles `.is-revealed` on the element once it scrolls into view,
   * so a component's own (paused) keyframe animation can run.
   */
  gate?: boolean;
}

const REVEALED_CLASS = 'is-revealed';
const entering = new WeakMap<Element, () => void>();
let observer: IntersectionObserver | null = null;

function getObserver(): IntersectionObserver | null {
  if (observer) return observer;
  if (typeof IntersectionObserver === 'undefined') return null;

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entering.get(entry.target)?.();
        entering.delete(entry.target);
        observer?.unobserve(entry.target);
      }
    },
    // Reveal once the element is just inside the viewport (bottom 8% stays a trigger buffer).
    { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
  );
  return observer;
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function parseOptions(value: unknown): RevealOptions {
  if (typeof value === 'number') return { delay: value };
  if (typeof value === 'string') return { variant: value as RevealVariant };
  if (value && typeof value === 'object') return value as RevealOptions;
  return {};
}

/**
 * Scroll-triggered entrance directive.
 *
 *   v-reveal                                  default rise + fade
 *   v-reveal="120"                            rise + fade after 120ms
 *   v-reveal="{ variant: 'scale', delay: 80 }"
 *   v-reveal="{ gate: true }"                 only adds `.is-revealed` on first view
 *
 * Styling lives in `src/styles/main.css` (`[data-reveal]`). Elements stay in the layout
 * while hidden, so revealing them never shifts the page. Respects prefers-reduced-motion
 * and falls back to instantly visible when IntersectionObserver is unavailable.
 */
export const vReveal: Directive<HTMLElement, RevealOptions | number | string | undefined> = {
  mounted(el, binding) {
    const { delay = 0, variant, gate = false } = parseOptions(binding.value);

    if (!gate) el.dataset.reveal = variant ?? 'up';
    if (delay > 0) el.style.setProperty('--reveal-delay', `${delay}ms`);

    const reveal = () => el.classList.add(REVEALED_CLASS);

    if (prefersReducedMotion()) {
      reveal();
      return;
    }

    const io = getObserver();
    if (!io) {
      reveal();
      return;
    }

    entering.set(el, reveal);
    io.observe(el);
  },

  unmounted(el) {
    entering.delete(el);
    observer?.unobserve(el);
  },
};
