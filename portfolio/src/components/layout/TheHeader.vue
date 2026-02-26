<template>
  <header class="header" :class="{ 'header--scrolled': scrolled, 'header--open': menuOpen }">
    <div class="header__inner container">

      <!-- Logo -->
      <RouterLink to="/" class="header__logo" @click="closeMenu">
        <span class="header__logo-text">YTC°</span>
      </RouterLink>

      <!-- Desktop Nav -->
      <nav class="header__nav" aria-label="Main navigation">
        <RouterLink
          v-for="link in navLinks"
          :key="link.path"
          :to="link.path"
          class="header__link t-label"
        >{{ link.label }}</RouterLink>
        <RouterLink to="/contact" class="header__cta t-label">Get in Touch</RouterLink>
      </nav>

      <!-- Mobile toggle -->
      <button
        class="header__toggle"
        :aria-label="menuOpen ? '關閉選單' : '開啟選單'"
        :aria-expanded="menuOpen"
        @click="toggleMenu"
      >
        <span class="header__bar" />
        <span class="header__bar" />
      </button>

    </div>

    <!-- Mobile overlay -->
    <Transition name="overlay">
      <div v-if="menuOpen" class="header__overlay">
        <nav class="header__mobile-nav">
          <RouterLink
            v-for="(link, i) in navLinks"
            :key="link.path"
            :to="link.path"
            class="header__mobile-link"
            :style="{ transitionDelay: `${0.06 + i * 0.05}s` }"
            @click="closeMenu"
          >
            <span class="header__mobile-num t-label">0{{ i + 1 }}</span>
            <span class="header__mobile-label">{{ link.label }}</span>
          </RouterLink>
        </nav>
        <span class="header__mobile-foot t-label">© {{ new Date().getFullYear() }} ytc studio</span>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const navLinks = [
  { path: '/works',    label: 'Works' },
  { path: '/about',   label: 'About' },
  { path: '/articles', label: 'Articles' },
  { path: '/contact', label: 'Contact' },
]

const scrolled  = ref(false)
const menuOpen  = ref(false)
const onScroll  = () => { scrolled.value = window.scrollY > 40 }
const toggleMenu = () => { menuOpen.value = !menuOpen.value }
const closeMenu  = () => { menuOpen.value = false }

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style lang="scss" scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  transition: background $duration-fast $ease-out, border-color $duration-fast;

  &--scrolled {
    background: rgba($cream, 0.95);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid $border-light;
  }

  &__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 4.5rem;
  }

  // Logo — DM Sans, uppercase
  &__logo {
    z-index: 110;
    display: flex;
    align-items: center;
  }

  &__logo-text {
    font-family: $font-sans;
    font-size: 0.9375rem;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: $off-black;
    transition: color $duration-fast;
  }

  // Desktop nav
  &__nav {
    display: flex;
    align-items: center;
    gap: $sp-10;

    @media (max-width: $bp-md) { display: none; }
  }

  &__link {
    color: $muted;
    letter-spacing: 0.08em;
    transition: color $duration-fast $ease-out, letter-spacing 0.3s $ease-out;

    &:hover {
      color: $off-black;
      letter-spacing: 0.22em;
    }

    &.router-link-active {
      color: $off-black;
    }
  }

  &__cta {
    padding: 0.45rem 1.1rem;
    border: 1px solid $off-black;
    color: $off-black;
    letter-spacing: 0.08em;
    transition: background $duration-fast $ease-out, color $duration-fast $ease-out;

    &:hover {
      background: $off-black;
      color: $cream;
    }
  }

  // Mobile toggle
  &__toggle {
    display: none;
    flex-direction: column;
    gap: 7px;
    z-index: 110;
    padding: $sp-2;

    @media (max-width: $bp-md) { display: flex; }
  }

  &__bar {
    display: block;
    width: 22px;
    height: 1px;
    background: $off-black;
    transition: transform $duration-fast $ease-out, opacity $duration-fast;
  }

  &--open &__bar {
    &:first-child { transform: translateY(4px) rotate(45deg); }
    &:last-child  { transform: translateY(-4px) rotate(-45deg); }
  }

  // Mobile overlay
  &__overlay {
    position: fixed;
    inset: 0;
    background: $cream;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: $sp-24 $container-x;
    z-index: 105;
  }

  &__mobile-nav {
    display: flex;
    flex-direction: column;
    gap: $sp-2;
  }

  &__mobile-link {
    display: flex;
    align-items: baseline;
    gap: $sp-4;
    padding: $sp-4 0;
    border-bottom: 1px solid $border-light;
    opacity: 0;
    transform: translateY(12px);
    transition: opacity $duration $ease-out, transform $duration $ease-out, color $duration-fast;

    .overlay-enter-active & {
      opacity: 1;
      transform: translateY(0);
    }

    &:hover .header__mobile-label { color: $muted; }
  }

  &__mobile-num {
    color: $light-muted;
    min-width: 2rem;
  }

  &__mobile-label {
    font-family: $font-serif;
    font-size: $text-2xl;
    font-weight: 300;
    font-style: italic;
    color: $dark;
    transition: color $duration-fast;
    letter-spacing: -0.015em;
  }

  &__mobile-foot {
    position: absolute;
    bottom: $sp-8;
    left: $container-x;
    color: $light-muted;
  }
}

// Overlay transition
.overlay-enter-active { transition: opacity 0.3s $ease-out; }
.overlay-leave-active  { transition: opacity 0.22s $ease-in-out; }
.overlay-enter-from,
.overlay-leave-to      { opacity: 0; }
</style>
