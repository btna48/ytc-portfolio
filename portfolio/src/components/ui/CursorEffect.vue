<template>
  <div class="cursor-dot"  ref="dot"  aria-hidden="true" />
  <div class="cursor-ring" ref="ring" aria-hidden="true" />
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const dot  = ref(null)
const ring = ref(null)

let ringX = window.innerWidth  / 2
let ringY = window.innerHeight / 2
let raf   = null

onMounted(() => {
  // Hide native cursor site-wide
  document.documentElement.style.cursor = 'none'

  const onMove = (e) => {
    // Dot: instant follow
    dot.value.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
    // Store target for ring
    ringX = e.clientX
    ringY = e.clientY
  }

  // Ring: lerp animation loop
  let currentX = ringX
  let currentY = ringY

  const animate = () => {
    currentX += (ringX - currentX) * 0.10
    currentY += (ringY - currentY) * 0.10
    ring.value.style.transform = `translate(${currentX}px, ${currentY}px)`
    raf = requestAnimationFrame(animate)
  }

  // Expand ring on interactive elements
  const onOver = (e) => {
    if (e.target.closest('a, button, [role="button"], .card')) {
      ring.value.classList.add('cursor-ring--hover')
      dot.value.classList.add('cursor-dot--hover')
    }
  }
  const onOut = (e) => {
    if (e.target.closest('a, button, [role="button"], .card')) {
      ring.value.classList.remove('cursor-ring--hover')
      dot.value.classList.remove('cursor-dot--hover')
    }
  }

  // Hide on mouse leave, show on enter
  const onLeave = () => { dot.value.style.opacity = '0'; ring.value.style.opacity = '0' }
  const onEnter = () => { dot.value.style.opacity = '1'; ring.value.style.opacity = '1' }

  window.addEventListener('mousemove', onMove, { passive: true })
  document.addEventListener('mouseover', onOver, true)
  document.addEventListener('mouseout',  onOut,  true)
  document.addEventListener('mouseleave', onLeave)
  document.addEventListener('mouseenter', onEnter)
  raf = requestAnimationFrame(animate)

  onUnmounted(() => {
    window.removeEventListener('mousemove', onMove)
    document.removeEventListener('mouseover', onOver, true)
    document.removeEventListener('mouseout',  onOut,  true)
    document.removeEventListener('mouseleave', onLeave)
    document.removeEventListener('mouseenter', onEnter)
    cancelAnimationFrame(raf)
    document.documentElement.style.cursor = ''
  })
})
</script>

<style lang="scss">
// ── Custom cursor — global (not scoped, needs to escape component) ─
// Only shown on pointer devices
@media (pointer: fine) {
  .cursor-dot,
  .cursor-ring {
    position: fixed;
    top: 0;
    left: 0;
    pointer-events: none;
    z-index: 9999;
    will-change: transform;
    border-radius: 50%;
  }

  .cursor-dot {
    width: 5px;
    height: 5px;
    margin-left: -2.5px;
    margin-top: -2.5px;
    background: $accent;
    transition: opacity 0.2s, width 0.2s, height 0.2s, background 0.2s;

    &--hover {
      width: 8px;
      height: 8px;
      margin-left: -4px;
      margin-top: -4px;
      background: $accent;
    }
  }

  .cursor-ring {
    width: 36px;
    height: 36px;
    margin-left: -18px;
    margin-top: -18px;
    border: 1.5px solid rgba($accent, 0.5);
    background: transparent;
    transition: opacity 0.2s, width 0.35s $ease-out, height 0.35s $ease-out,
                margin 0.35s $ease-out, border-color 0.25s, background 0.25s;

    &--hover {
      width: 60px;
      height: 60px;
      margin-left: -30px;
      margin-top: -30px;
      border-color: $accent;
      background: rgba($accent, 0.06);
    }
  }

  // Hide native cursor everywhere
  * { cursor: none !important; }
}
</style>
