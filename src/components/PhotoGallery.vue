<script setup lang="ts">
import { ref } from 'vue';
import { Camera } from 'lucide-vue-next';
import { vReveal } from '@/directives/reveal';

interface GalleryPhoto {
  label: string;
  alt: string;
  /** Short quote shown beneath the photo. */
  caption: string;
  /**
   * Local path to the real photo, e.g. '/images/gallery/photo-1.jpg'.
   * Leave empty to keep the elegant template placeholder.
   */
  src: string;
  /**
   * CSS object-position that keeps the subject in frame when the photo is
   * cropped by a tile's aspect ratio. Defaults to center.
   */
  position?: string;
}

const photos: GalleryPhoto[] = [
  {
    label: 'The Softest One',
    alt: 'Holding a fluffy pink plush toy at a restaurant table, smiling softly.',
    caption: 'You make the whole world feel a little softer.',
    src: '/images/gallery/photo-1.jpg',
    position: '45% 50%',
  },
  {
    label: 'Café Window',
    alt: 'Standing in front of a café window, holding an iced coffee.',
    caption: 'My favorite view is you at a café window.',
    src: '/images/gallery/photo-2.jpg',
  },
  {
    label: 'Sweetest Treat',
    alt: 'Holding a cup of chocolate dessert while wearing a floral top and cream cardigan.',
    caption: 'Sweet moments look good on you.',
    src: '/images/gallery/photo-3.jpg',
  },
  {
    label: 'Gentle Soul',
    alt: 'Holding a calico cat close and looking at the camera.',
    caption: "Even the cat knows you're the gentlest soul.",
    src: '/images/gallery/photo-4.jpg',
  },
  {
    label: 'Midnight Hush',
    alt: 'Wearing a purple satin top in a dim room, one finger resting on her lips.',
    caption: 'Even in the dark, my eyes find only you.',
    src: '/images/gallery/photo-5.jpg',
  },
  {
    label: 'Sweet Tooth',
    alt: 'Pouting behind a tall cup of shaved ice topped with chocolate crumbs.',
    caption: 'Sweeter than dessert, and twice as cute.',
    src: '/images/gallery/photo-6.jpg',
    position: '22% 50%',
  },
];

const missingPhotos = ref<Record<number, boolean>>({});

function handleImageError(index: number) {
  missingPhotos.value[index] = true;
}
</script>

<template>
  <section class="photo-gallery bg-ivory" aria-labelledby="gallery-title">
    <div class="photo-gallery__inner">
      <header class="photo-gallery__header">
        <h2 id="gallery-title" class="gallery-title">A Gallery of You</h2>
        <p class="gallery-subtitle">
          A few moments of someone who makes my world brighter.
        </p>
      </header>

      <ul class="gallery-grid">
        <li
          v-for="(photo, index) in photos"
          :key="photo.label"
          class="gallery-item"
          :class="{
            'gallery-item--featured': index === 0,
            'gallery-item--wide': index === photos.length - 1,
          }"
          v-reveal="{ variant: 'scale', delay: (index % 2) * 110 }"
        >
          <figure class="gallery-card">
            <div class="gallery-frame">
              <img
                v-if="photo.src && !missingPhotos[index]"
                class="gallery-image"
                :src="photo.src"
                :alt="photo.alt"
                :style="photo.position ? { objectPosition: photo.position } : undefined"
                loading="lazy"
                decoding="async"
                @error="handleImageError(index)"
              />
              <div
                v-else
                class="gallery-placeholder"
                role="img"
                :aria-label="`${photo.label} placeholder`"
              >
                <span class="gallery-placeholder__icon-wrap" aria-hidden="true">
                  <Camera
                    class="gallery-placeholder__icon"
                    :size="24"
                    :stroke-width="1.5"
                  />
                </span>
                <span class="gallery-placeholder__label">{{ photo.label }}</span>
              </div>
            </div>

            <figcaption class="gallery-caption">
              {{ photo.caption }}
            </figcaption>
          </figure>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.photo-gallery {
  padding: clamp(4rem, 11vw, 6.5rem) 1.5rem;
}

.photo-gallery__inner {
  width: 100%;
  max-width: 68rem;
  margin-inline: auto;
}

.photo-gallery__header {
  max-width: 36rem;
  margin-inline: auto;
  text-align: center;
}

.gallery-title {
  font-family: var(--font-display);
  font-size: clamp(2.1rem, 8vw, 3.25rem);
  font-weight: 500;
  line-height: 1.12;
  color: var(--color-burgundy);
}

.gallery-subtitle {
  margin-top: 0.9rem;
  font-family: var(--font-body);
  font-size: clamp(0.98rem, 3.6vw, 1.1rem);
  line-height: 1.65;
  color: var(--color-burgundy);
  opacity: 0.72;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 2.75rem;
  padding: 0;
  list-style: none;
}

.gallery-item {
  min-width: 0;
}

.gallery-item--featured,
.gallery-item--wide {
  grid-column: 1 / -1;
}

.gallery-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  margin: 0;
  padding: 0.5rem 0.5rem 0.85rem;
  border: 1px solid rgb(246 213 222 / 0.75);
  border-radius: 1.5rem;
  background: linear-gradient(180deg, rgb(255 253 249 / 0.96) 0%, var(--color-ivory) 100%);
  box-shadow:
    0 1px 2px rgb(185 110 133 / 0.1),
    0 6px 14px -8px rgb(185 110 133 / 0.22),
    0 18px 36px -18px rgb(185 110 133 / 0.4);
  transition:
    transform 320ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 320ms cubic-bezier(0.22, 1, 0.36, 1);
}

.gallery-frame {
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: 1rem;
  background: linear-gradient(
    158deg,
    var(--color-blush) 0%,
    var(--color-ivory) 52%,
    var(--color-soft-rose) 100%
  );
}

.gallery-item--featured .gallery-frame {
  aspect-ratio: 4 / 3;
}

.gallery-item--wide .gallery-frame {
  aspect-ratio: 16 / 9;
}

.gallery-image {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
}

.gallery-placeholder {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  padding: 0.9rem;
  text-align: center;
  color: var(--color-dusty-rose);
  background:
    radial-gradient(circle at 28% 18%, rgb(255 255 255 / 0.85) 0%, transparent 52%),
    radial-gradient(circle at 82% 88%, rgb(185 110 133 / 0.18) 0%, transparent 55%),
    linear-gradient(
      158deg,
      var(--color-blush) 0%,
      var(--color-ivory) 52%,
      var(--color-soft-rose) 100%
    );
}

.gallery-placeholder::before {
  content: '';
  position: absolute;
  inset: 0.6rem;
  border: 1px dashed rgb(185 110 133 / 0.3);
  border-radius: 0.7rem;
  pointer-events: none;
}

.gallery-placeholder__icon-wrap {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 9999px;
  color: var(--color-dusty-rose);
  background: rgb(255 248 240 / 0.78);
  box-shadow:
    0 2px 8px -2px rgb(185 110 133 / 0.28),
    inset 0 0 0 1px rgb(255 255 255 / 0.65);
}

.gallery-placeholder__icon {
  opacity: 0.85;
  transform-origin: center;
  animation: gallery-icon-bob 4.8s ease-in-out infinite;
  transition: transform 420ms cubic-bezier(0.22, 1, 0.36, 1);
}

.gallery-item:nth-child(even) .gallery-placeholder__icon {
  animation-delay: -2.4s;
}

@keyframes gallery-icon-bob {
  0%,
  100% {
    translate: 0 0;
  }
  50% {
    translate: 0 -5px;
  }
}

.gallery-placeholder__label {
  padding: 0.28rem 0.75rem;
  border-radius: 9999px;
  font-family: var(--font-body);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  color: var(--color-burgundy);
  opacity: 0.75;
  background: rgb(255 248 240 / 0.72);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.6);
}

.gallery-caption {
  margin-top: 0.8rem;
  padding-inline: 0.25rem;
  font-family: var(--font-body);
  font-size: clamp(0.72rem, 2.4vw, 0.85rem);
  line-height: 1.45;
  text-align: center;
  color: var(--color-burgundy);
  opacity: 0.72;
}

@media (min-width: 640px) {
  .gallery-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem;
    margin-top: 3.25rem;
  }

  .gallery-item--featured {
    grid-column: span 2;
    grid-row: span 2;
  }

  .gallery-item--wide {
    grid-column: auto;
  }

  .gallery-item--featured .gallery-frame {
    flex: 1;
    aspect-ratio: auto;
    min-height: 0;
  }

  .gallery-item--wide .gallery-frame {
    aspect-ratio: 4 / 5;
  }

  .gallery-card {
    padding: 0.6rem 0.6rem 0.95rem;
  }
}

@media (hover: hover) {
  .gallery-item:hover {
    z-index: 1;
  }

  .gallery-card:hover {
    transform: translateY(-5px) scale(1.02);
    box-shadow:
      0 2px 4px rgb(185 110 133 / 0.12),
      0 10px 22px -8px rgb(185 110 133 / 0.3),
      0 24px 48px -18px rgb(185 110 133 / 0.5),
      0 0 22px -6px rgb(185 110 133 / 0.3);
  }

  .gallery-card:hover .gallery-placeholder__icon {
    transform: rotate(-10deg) scale(1.08);
  }

  .gallery-card:hover .gallery-image {
    transform: scale(1.06);
  }
}

</style>
