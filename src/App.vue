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
const musicRef = ref<InstanceType<typeof BackgroundMusic> | null>(null);

function handleOpening() {
  void musicRef.value?.startPlayback();
}

function handleOpened() {
  if (hasOpened.value) return;
  hasOpened.value = true;
}
</script>

<template>
  <main class="app-stage">
    <Transition name="section-fade" mode="out-in">
      <EnvelopeOpening
        v-if="!hasOpened"
        key="envelope"
        @opening="handleOpening"
        @opened="handleOpened"
      />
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

    <BackgroundMusic ref="musicRef" :show-controls="hasOpened" />
  </main>
</template>

<style scoped>
.app-stage {
  min-height: 100dvh;
}

.story-flow {
  width: 100%;
}

.section-fade-enter-active {
  transition: opacity 700ms ease;
}

.section-fade-leave-active {
  transition:
    opacity 550ms ease,
    transform 550ms cubic-bezier(0.4, 0, 0.2, 1);
}

.section-fade-enter-from,
.section-fade-leave-to {
  opacity: 0;
}

/* Only the envelope recedes during the leave phase. The story flow fades in without a
   transform so the fixed navigation and music pill stay anchored to the viewport. */
.section-fade-leave-to:not(.story-flow) {
  transform: scale(0.96);
}

@media (max-width: 900px) {
  .story-flow :deep(.final-page) {
    padding-bottom: calc(
      clamp(4.5rem, 12vw, 7rem) + 1.5rem + env(safe-area-inset-bottom, 0px)
    );
  }
}
</style>
