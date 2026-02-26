<template>
  <div v-if="work" class="work-detail">
    <div class="container">

      <!-- Back -->
      <RouterLink to="/works" class="work-detail__back t-label">← Works</RouterLink>

      <!-- Header -->
      <header class="work-detail__header">
        <div class="work-detail__meta-top t-label">
          <span>{{ work.year }}</span>
          <span>—</span>
          <span>{{ work.category }}</span>
        </div>
        <h1 class="work-detail__title t-display">{{ work.title }}</h1>
        <div class="work-detail__tags">
          <span v-for="tag in work.tags" :key="tag" class="work-detail__tag t-label">{{ tag }}</span>
        </div>
      </header>

      <!-- Hero image placeholder -->
      <div class="work-detail__hero" :style="{ backgroundColor: work.color }">
        <span class="t-label work-detail__hero-label">{{ work.title }}</span>
      </div>

      <!-- Description -->
      <div class="work-detail__body">
        <p class="work-detail__desc t-lead">{{ work.description }}</p>
        <p class="work-detail__desc-zh">{{ work.descriptionZh }}</p>
      </div>

      <!-- Image grid placeholder -->
      <div class="work-detail__images">
        <div class="work-detail__img-block work-detail__img-block--lg"
             :style="{ backgroundColor: work.color }">
          <span class="t-label work-detail__img-label">Image 01</span>
        </div>
        <div class="work-detail__img-row">
          <div class="work-detail__img-block"
               :style="{ backgroundColor: work.color, opacity: 0.7 }">
            <span class="t-label work-detail__img-label">Image 02</span>
          </div>
          <div class="work-detail__img-block"
               :style="{ backgroundColor: work.color, opacity: 0.5 }">
            <span class="t-label work-detail__img-label">Image 03</span>
          </div>
        </div>
      </div>

      <!-- Navigation -->
      <nav class="work-detail__nav">
        <RouterLink v-if="prevWork" :to="`/works/${prevWork.slug}`" class="work-detail__nav-link t-label">
          ← {{ prevWork.title }}
        </RouterLink>
        <span v-else />
        <RouterLink v-if="nextWork" :to="`/works/${nextWork.slug}`" class="work-detail__nav-link t-label">
          {{ nextWork.title }} →
        </RouterLink>
      </nav>

    </div>
  </div>

  <div v-else class="container" style="padding-top: 8rem;">
    <p class="t-label">Work not found.</p>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { works, getWorkBySlug } from '@/data/works.js'
import { gsap } from 'gsap'

const route = useRoute()
const work = computed(() => getWorkBySlug(route.params.slug))

const currentIndex = computed(() => works.findIndex(w => w.slug === route.params.slug))
const prevWork = computed(() => works[currentIndex.value - 1] ?? null)
const nextWork = computed(() => works[currentIndex.value + 1] ?? null)

onMounted(() => {
  gsap.from('.work-detail__title', { y: 50, opacity: 0, duration: 1.1, ease: 'power3.out', delay: 0.1 })
  gsap.from('.work-detail__hero', { y: 30, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.35 })
  gsap.from('.work-detail__body', { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.5 })
})
</script>

<style lang="scss" scoped>
.work-detail {
  padding-top: $sp-10;
  padding-bottom: $sp-32;

  &__back {
    display: inline-block;
    color: $muted;
    margin-bottom: $sp-12;
    transition: color $duration-fast;
    &:hover { color: $off-black; }
  }

  &__header {
    display: flex;
    flex-direction: column;
    gap: $sp-4;
    padding-bottom: $sp-10;
    border-bottom: 1px solid $border-light;
    margin-bottom: $sp-12;
  }

  &__meta-top {
    display: flex;
    gap: $sp-2;
    color: $muted;
  }

  &__title {
    font-size: clamp(3rem, 8vw, 7rem);
    line-height: 0.9;
  }

  &__tags {
    display: flex;
    gap: $sp-2;
    flex-wrap: wrap;
  }

  &__tag {
    padding: $sp-1 $sp-3;
    border: 1px solid $border-light;
    color: $muted;
  }

  &__hero {
    width: 100%;
    aspect-ratio: 16/8;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: $sp-12;
  }

  &__hero-label { color: rgba($off-black, 0.3); }

  &__body {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: $sp-8;
    margin-bottom: $sp-16;

    @media (max-width: $bp-md) { grid-template-columns: 1fr; }
  }

  &__desc { }

  &__desc-zh {
    font-family: $font-sans;
    font-size: $text-sm;
    color: $muted;
    line-height: 1.9;
  }

  &__images {
    display: flex;
    flex-direction: column;
    gap: $grid-gap;
    margin-bottom: $sp-20;
  }

  &__img-block {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;

    &--lg { aspect-ratio: 16/9; }
    &:not(&--lg) { aspect-ratio: 4/3; }
  }

  &__img-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: $grid-gap;

    @media (max-width: $bp-sm) { grid-template-columns: 1fr; }
  }

  &__img-label { color: rgba($off-black, 0.2); }

  &__nav {
    display: flex;
    justify-content: space-between;
    padding-top: $sp-10;
    border-top: 1px solid $border-light;
  }

  &__nav-link {
    color: $muted;
    transition: color $duration-fast;
    &:hover { color: $off-black; }
  }
}
</style>
