<template>
  <CursorEffect />
  <TheHeader />
  <main class="main-content">
    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </main>
  <TheFooter />
</template>

<script setup>
import TheHeader    from '@/components/layout/TheHeader.vue'
import TheFooter    from '@/components/layout/TheFooter.vue'
import CursorEffect from '@/components/ui/CursorEffect.vue'
</script>

<style lang="scss">
.main-content {
  padding-top: 4rem;
  min-height: 100vh;
}

// ── Page fade transition ────────────────────────────────────────
.page-enter-active {
  transition: opacity 0.4s $ease-out, transform 0.4s $ease-out;
}
.page-leave-active {
  transition: opacity 0.25s $ease-in-out, transform 0.25s $ease-in-out;
  position: absolute;
  width: 100%;
}
.page-enter-from {
  opacity: 0;
  transform: translateY(16px);
}
.page-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
