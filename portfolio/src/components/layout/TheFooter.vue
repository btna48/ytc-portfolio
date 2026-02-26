<template>
  <footer class="footer">
    <span class="rule" />
    <div class="footer__inner container">

      <div class="footer__left">
        <span class="footer__brand">ytc studio</span>
        <span class="footer__tagline t-label">Brand Identity · Visual Design</span>
      </div>

      <nav class="footer__nav">
        <RouterLink
          v-for="link in navLinks"
          :key="link.path"
          :to="link.path"
          class="footer__link t-label"
        >{{ link.label }}</RouterLink>
      </nav>

      <div class="footer__right t-label">
        © {{ new Date().getFullYear() }} Bettina Chang
      </div>

    </div>
  </footer>
</template>

<script setup>
const navLinks = [
  { path: '/works',    label: 'Works' },
  { path: '/about',   label: 'About' },
  { path: '/articles', label: 'Articles' },
  { path: '/contact', label: 'Contact' },
]
</script>

<style lang="scss" scoped>
.footer {
  background: $cream;

  &__inner {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    padding-top: $sp-8;
    padding-bottom: $sp-8;
    gap: $sp-6;

    @media (max-width: $bp-md) {
      grid-template-columns: 1fr;
      gap: $sp-4;
    }
  }

  &__left {
    display: flex;
    flex-direction: column;
    gap: $sp-1;
  }

  &__brand {
    font-family: $font-serif;
    font-size: 1rem;
    font-weight: 400;
    letter-spacing: 0.06em;
    color: $off-black;
  }

  &__tagline {
    color: $light-muted;
  }

  &__nav {
    display: flex;
    gap: $sp-8;

    @media (max-width: $bp-md) {
      order: -1;
      gap: $sp-6;
      flex-wrap: wrap;
    }
  }

  &__link {
    color: $muted;
    transition: color $duration-fast $ease-out;

    &:hover { color: $off-black; }
    &.router-link-active { color: $accent; }
  }

  &__right {
    text-align: right;
    color: $light-muted;

    @media (max-width: $bp-md) {
      text-align: left;
    }
  }
}
</style>
