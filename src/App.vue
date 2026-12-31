<script setup lang="ts">
import { ref } from 'vue';
import EnvelopeOpening from '@/components/EnvelopeOpening.vue';
import WelcomeSection from '@/components/WelcomeSection.vue';
import PhotoGallery from '@/components/PhotoGallery.vue';
import LittleThings from '@/components/LittleThings.vue';
import LoveLetter from '@/components/LoveLetter.vue';
import NewChapter from '@/components/NewChapter.vue';
import LittleGarden from '@/components/LittleGarden.vue';
import FinalPage from '@/components/FinalPage.vue';
import BackgroundMusic from '@/components/BackgroundMusic.vue';
import SiteNavigation from '@/components/SiteNavigation.vue';

const hasOpened = ref(false);

function handleOpened() {
  if (hasOpened.value) return;
  hasOpened.value = true;
}
</script>

<template>
  <main class="app-stage">
    <Transition name="section-fade" mode="out-in">
      <EnvelopeOpening v-if="!hasOpened" key="envelope" @opened="handleOpened" />
      <div v-else key="story" class="story-flow">
        <SiteNavigation />
        <WelcomeSection id="welcome" />
        <PhotoGallery id="gallery" />
        <LittleThings id="little-things" />
        <LoveLetter id="letter" />
        <NewChapter id="new-chapter" />
        <LittleGarden id="garden" />
        <FinalPage id="final" />
      </div>
    </Transition>

    <BackgroundMusic v-if="hasOpened" />
  </main>
</template>

<style scoped>
.app-stage {
  min-height: 100dvh;
}

.story-flow {
  width: 100%;
}

.section-fade-enter-active,
.section-fade-leave-active {
  transition: opacity 600ms ease;
}

.section-fade-enter-from,
.section-fade-leave-to {
  opacity: 0;
}

@media (max-width: 900px) {
  .story-flow :deep(.final-page) {
    padding-bottom: calc(
      clamp(4.5rem, 12vw, 7rem) + 1.5rem + env(safe-area-inset-bottom, 0px)
    );
  }
}

@media (prefers-reduced-motion: reduce) {
  .section-fade-enter-active,
  .section-fade-leave-active {
    transition: none;
  }
}
</style>
