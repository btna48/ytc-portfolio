<template>
  <RouterLink :to="`/works/${work.slug}`" class="card" :class="`card--${size}`">
    <!-- Thumbnail -->
    <div class="card__thumb" :style="{ backgroundColor: work.color }">
      <img v-if="work.thumbnail" :src="work.thumbnail" :alt="work.title" loading="lazy" />
      <span v-else class="card__thumb-placeholder t-label">{{ work.category }}</span>

      <!-- Subtle hover overlay -->
      <div class="card__overlay">
        <span class="card__overlay-cta t-label">View Project →</span>
      </div>
    </div>

    <!-- Info -->
    <div class="card__info">
      <div class="card__meta t-label">
        <span>{{ work.year }}</span>
        <span class="card__meta-sep">—</span>
        <span>{{ work.category }}</span>
      </div>
      <h3 class="card__title">{{ work.title }}</h3>
    </div>
  </RouterLink>
</template>

<script setup>
defineProps({
  work: { type: Object, required: true },
  size: { type: String, default: 'md' },
})
</script>

<style lang="scss" scoped>
.card {
  display: block;

  // Sizes
  &--sm .card__thumb { aspect-ratio: 4/3; }
  &--md .card__thumb { aspect-ratio: 3/4; }
  &--lg .card__thumb { aspect-ratio: 16/10; }

  &__thumb {
    position: relative;
    overflow: hidden;
    width: 100%;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.8s $ease-out;
    }
  }

  // Gentle scale on hover
  &:hover .card__thumb img,
  &:hover .card__thumb-placeholder { transform: scale(1.04); }

  &__thumb-placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    min-height: 200px;
    color: rgba($off-black, 0.25);
    transition: transform 0.8s $ease-out;
  }

  // Minimal vignette overlay
  &__overlay {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: flex-end;
    padding: $sp-6;
    background: linear-gradient(
      to top,
      rgba($off-black, 0.52) 0%,
      transparent 55%
    );
    opacity: 0;
    transition: opacity 0.35s $ease-out;
  }

  &:hover &__overlay { opacity: 1; }

  &__overlay-cta {
    color: $warm-white;
    letter-spacing: 0.14em;
    transform: translateY(8px);
    transition: transform 0.35s $ease-out;
  }

  &:hover &__overlay-cta { transform: translateY(0); }

  // Card info
  &__info {
    padding-top: $sp-4;
  }

  &__meta {
    display: flex;
    align-items: center;
    gap: $sp-2;
    margin-bottom: $sp-2;
  }

  &__meta-sep { color: $border-warm; }

  &__title {
    font-family: $font-display;
    font-size: $text-base;
    font-weight: 700;
    letter-spacing: 0.02em;
    text-transform: uppercase;
    color: $dark;
    line-height: 1.2;
    transition: color $duration-fast $ease-out;

    .card:hover & { color: $muted; }
  }
}
</style>
