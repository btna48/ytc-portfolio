<template>
  <div class="works-page">

    <!-- Page header -->
    <header class="works-page__header container">
      <div class="works-page__title-block">
        <span class="t-label">02 — Works</span>
        <h1 class="works-page__title">
          SELECTED<br /><em>*Projects</em>
        </h1>
      </div>
      <p class="works-page__count t-label">{{ filtered.length }} Projects</p>
    </header>

    <!-- Filter -->
    <div class="works-page__filters container">
      <button
        class="filter-btn t-label"
        :class="{ 'filter-btn--active': activeCategory === null }"
        @click="activeCategory = null"
      >All</button>
      <button
        v-for="cat in categories"
        :key="cat"
        class="filter-btn t-label"
        :class="{ 'filter-btn--active': activeCategory === cat }"
        @click="activeCategory = cat"
      >{{ cat }}</button>
    </div>

    <!-- Work panels -->
    <div class="works-page__list">
      <div
        v-for="(work, i) in filtered"
        :key="work.id"
        class="work-panel"
      >
        <RouterLink :to="`/works/${work.slug}`" class="work-panel__inner">

          <div class="work-panel__left">
            <h2 class="work-panel__title">{{ work.title.toUpperCase() }}</h2>
            <span class="work-panel__counter t-label">
              ({{ String(i + 1).padStart(2, '0') }}/{{ String(filtered.length).padStart(2, '0') }})
            </span>
            <p class="work-panel__desc">{{ work.description }}</p>
            <div class="work-panel__meta">
              <div class="work-panel__meta-item">
                <span class="t-label work-panel__meta-label">Service:</span>
                <span class="work-panel__meta-value">{{ work.category }}</span>
              </div>
              <div class="work-panel__meta-item">
                <span class="t-label work-panel__meta-label">Year:</span>
                <span class="work-panel__meta-value">{{ work.year }}</span>
              </div>
            </div>
            <span class="work-panel__cta t-label">VIEW</span>
          </div>

          <div class="work-panel__right">
            <div class="work-panel__img" :style="{ backgroundColor: work.color }">
              <img v-if="work.thumbnail" :src="work.thumbnail" :alt="work.title" loading="lazy" />
            </div>
            <span class="work-panel__view-rotated t-label">VIEW</span>
          </div>

        </RouterLink>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { works, categories } from '@/data/works.js'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const activeCategory = ref(null)
const filtered = computed(() =>
  activeCategory.value ? works.filter(w => w.category === activeCategory.value) : works
)

onMounted(() => {
  gsap.from('.works-page__title', {
    y: 60, opacity: 0, duration: 1.2, ease: 'power4.out', delay: 0.1
  })
  gsap.from('.works-page__filters', {
    y: 20, opacity: 0, duration: 0.7, ease: 'power2.out', delay: 0.35
  })

  gsap.utils.toArray('.work-panel').forEach((el) => {
    const title = el.querySelector('.work-panel__title')
    const img   = el.querySelector('.work-panel__right')
    gsap.from(title, {
      scrollTrigger: { trigger: el, start: 'top 82%' },
      x: -40, opacity: 0, duration: 1, ease: 'power3.out'
    })
    gsap.from(img, {
      scrollTrigger: { trigger: el, start: 'top 82%' },
      x: 60, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 0.1
    })
  })
})
</script>

<style lang="scss" scoped>
.works-page {
  padding-top: 4.5rem;
  padding-bottom: $sp-32;

  &__header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    padding-top: $sp-16;
    padding-bottom: $sp-10;
    border-bottom: 1px solid $border-light;
  }

  &__title {
    font-family: $font-display;
    font-size: clamp(3rem, 7vw, 6rem);
    font-weight: 900;
    letter-spacing: -0.03em;
    line-height: 0.9;
    color: $off-black;
    text-transform: uppercase;
    margin-top: $sp-4;

    em {
      display: block;
      font-family: $font-serif;
      font-style: italic;
      font-weight: 300;
      text-transform: none;
      color: $light-muted;
      letter-spacing: -0.01em;
    }
  }

  &__count {
    color: $light-muted;
    align-self: flex-end;
  }

  &__filters {
    display: flex;
    flex-wrap: wrap;
    gap: $sp-2;
    padding-top: $sp-6;
    padding-bottom: $sp-6;
    border-bottom: 1px solid $border-light;
  }

  &__list {
    display: flex;
    flex-direction: column;
  }
}

.filter-btn {
  padding: $sp-2 $sp-4;
  border: 1px solid $border-light;
  color: $muted;
  transition: all $duration-fast $ease-out;

  &:hover {
    border-color: $off-black;
    color: $off-black;
  }

  &--active {
    background: $off-black;
    border-color: $off-black;
    color: $cream;
  }
}

.work-panel {
  border-bottom: 1px solid $border-light;

  &__inner {
    display: grid;
    grid-template-columns: 55fr 45fr;
    min-height: 80vh;

    @media (max-width: $bp-md) {
      grid-template-columns: 1fr;
      min-height: auto;
    }
  }

  &__left {
    padding: $sp-12 $container-x $sp-12;
    display: flex;
    flex-direction: column;
  }

  &__title {
    font-family: $font-display;
    font-size: clamp(2.5rem, 5vw, 5.5rem);
    font-weight: 900;
    letter-spacing: -0.025em;
    color: $off-black;
    line-height: 1;
  }

  &__counter {
    color: $muted;
    margin-top: $sp-3;
    letter-spacing: 0.04em;
  }

  &__desc {
    font-family: $font-sans;
    font-size: $text-sm;
    color: $muted;
    line-height: 1.75;
    max-width: 380px;
    margin-top: auto;
    padding-top: $sp-16;
  }

  &__meta {
    display: flex;
    flex-direction: column;
    gap: $sp-3;
    margin-top: $sp-6;
  }

  &__meta-item {
    display: flex;
    flex-direction: column;
    gap: $sp-1;
  }

  &__meta-label { color: $light-muted; }

  &__meta-value {
    font-family: $font-sans;
    font-size: $text-sm;
    color: $off-black;
  }

  &__cta {
    display: inline-block;
    margin-top: $sp-8;
    color: $off-black;
    letter-spacing: 0.2em;
    border-bottom: 1px solid $off-black;
    padding-bottom: 2px;
    width: fit-content;
    transition: letter-spacing 0.3s $ease-out;

    &:hover { letter-spacing: 0.35em; }
  }

  &__right {
    position: relative;
    overflow: hidden;

    @media (max-width: $bp-md) {
      min-height: 56vw;
    }
  }

  &__img {
    position: absolute;
    inset: 0;
    transition: transform 0.9s $ease-out;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__inner:hover &__img {
    transform: scale(1.03);
  }

  &__view-rotated {
    position: absolute;
    right: 1.5rem;
    top: 50%;
    transform: translateY(-50%);
    writing-mode: vertical-rl;
    text-orientation: mixed;
    letter-spacing: 0.25em;
    color: rgba($off-black, 0.25);
    transition: color $duration-fast;
  }

  &__inner:hover &__view-rotated {
    color: $off-black;
  }
}
</style>
