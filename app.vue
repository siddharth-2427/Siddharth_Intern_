<script setup lang="ts">
useSmoothScroll();
</script>

<template>
  <div class="font-body text-charcoal bg-white antialiased overflow-x-hidden">
    <!-- Skip to main content link -->
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-maroon focus:text-white focus:px-4 focus:py-2.5 focus:rounded-lg focus:text-sm focus:font-medium focus:shadow-lg"
    >
      Skip to main content
    </a>

    <AppHeader />

    <main id="main" tabindex="-1" class="focus:outline-none">
      <HeroSection />
      <ScenesSceneA />
      <ScenesSceneB />
      <ScenesSceneC />
      <ScenesSceneD />
      <OurFoodSection />
      <FactsBento />
      <StatementStrip />
      <MarqueeStrip />
      <StorySection />
      <ScenesTwoWays />
      <ScenesTextMoment />
      <SignatureDishes />
      <GallerySection />
      <ScenesStepperClose />
      <FindUs />
      <ClosingStatement />
    </main>

    <AppFooter />
  </div>
</template>
