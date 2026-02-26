<template>
  <div class="about">
    <div class="container">

      <!-- Header -->
      <header class="about__header">
        <span class="t-label">03 — About</span>
        <h1 class="about__title">
          YTC<br /><em>*studio</em>
        </h1>
      </header>

      <span class="rule" />

      <!-- Main content -->
      <div class="about__body">

        <!-- Portrait + intro -->
        <div class="about__intro">
          <div class="about__portrait">
            <span class="t-label about__portrait-label">Bettina Chang</span>
          </div>
          <div class="about__intro-text">
            <h2 class="about__intro-heading">
              DESIGNER,<br /><em>*visual storyteller</em>
            </h2>
            <p class="about__bio">
              Bettina Chang 是 ytc studio 的主理人，專注於品牌識別設計、字體排印與視覺系統。
              相信好的設計始於深刻的理解——理解品牌、理解受眾、理解空白的重量。
            </p>
            <p class="about__bio about__bio--en">
              Principal of ytc studio. I work with brands that value clarity, craft, and conviction.
              Every engagement begins with listening, and ends with a visual language that is unmistakably yours.
            </p>
          </div>
        </div>

        <!-- Capabilities -->
        <div class="about__capabilities">
          <span class="t-label about__section-label">Capabilities</span>
          <div class="about__cap-grid">
            <div v-for="cap in capabilities" :key="cap.title" class="about__cap-item">
              <h3 class="about__cap-title">{{ cap.title }}</h3>
              <ul class="about__cap-list">
                <li v-for="item in cap.items" :key="item" class="t-label about__cap-li">{{ item }}</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Credentials -->
        <div class="about__credentials">
          <span class="rule" />
          <div class="about__cred-grid">
            <div class="about__cred-block">
              <span class="t-label about__section-label">Based in</span>
              <p class="about__cred-value">Taiwan</p>
            </div>
            <div class="about__cred-block">
              <span class="t-label about__section-label">Available for</span>
              <p class="about__cred-value">Freelance & Collaboration</p>
            </div>
            <div class="about__cred-block">
              <span class="t-label about__section-label">Languages</span>
              <p class="about__cred-value">中文 · English</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const capabilities = [
  {
    title: 'Brand Identity',
    items: ['Visual Identity Systems', 'Wordmark & Logo Design', 'Brand Guidelines', 'Art Direction'],
  },
  {
    title: 'Typography',
    items: ['Editorial Layout', 'Type Pairing', 'Hierarchy Systems', 'Print Design'],
  },
  {
    title: 'Digital',
    items: ['Website Design', 'UI/UX', 'Motion Direction', 'Social Visual'],
  },
  {
    title: 'Packaging',
    items: ['Label Design', 'Structural Concept', 'Luxury Packaging', 'Campaign Visuals'],
  },
]

onMounted(() => {
  gsap.from('.about__title', { y: 60, opacity: 0, duration: 1.2, ease: 'power4.out', delay: 0.1 })
  gsap.from('.about__portrait', { y: 30, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.3 })
  gsap.from('.about__intro-text', { y: 30, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.45 })

  gsap.utils.toArray('.about__cap-item, .about__cred-block').forEach((el, i) => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 88%' },
      y: 24, opacity: 0, duration: 0.8, ease: 'power3.out',
      delay: (i % 4) * 0.08
    })
  })
})
</script>

<style lang="scss" scoped>
.about {
  padding-top: 4.5rem;
  padding-bottom: $sp-32;

  &__header {
    padding-top: $sp-16;
    padding-bottom: $sp-10;
    display: flex;
    flex-direction: column;
    gap: $sp-4;
  }

  &__title {
    font-family: $font-display;
    font-size: clamp(4rem, 10vw, 9rem);
    font-weight: 900;
    line-height: 0.88;
    letter-spacing: -0.03em;
    text-transform: uppercase;
    color: $off-black;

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

  &__body {
    display: flex;
    flex-direction: column;
    gap: $sp-24;
    padding-top: $sp-16;
  }

  &__intro {
    display: grid;
    grid-template-columns: 2fr 3fr;
    gap: $sp-12;
    align-items: start;

    @media (max-width: $bp-md) { grid-template-columns: 1fr; }
  }

  &__portrait {
    aspect-ratio: 3/4;
    background: $border-light;
    display: flex;
    align-items: flex-end;
    padding: $sp-4;
  }

  &__portrait-label { color: $muted; }

  &__intro-text {
    display: flex;
    flex-direction: column;
    gap: $sp-6;
    padding-top: $sp-2;
  }

  &__intro-heading {
    font-family: $font-display;
    font-size: clamp(2rem, 4vw, 3.5rem);
    font-weight: 900;
    letter-spacing: -0.025em;
    line-height: 0.95;
    text-transform: uppercase;
    color: $off-black;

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

  &__bio {
    font-size: $text-base;
    color: $muted;
    line-height: 1.85;
  }

  &__bio--en {
    font-family: $font-serif;
    font-style: italic;
    font-size: $text-md;
    color: $off-black;
  }

  &__section-label {
    display: block;
    margin-bottom: $sp-6;
    color: $light-muted;
  }

  &__cap-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: $sp-6;

    @media (max-width: $bp-lg) { grid-template-columns: repeat(2, 1fr); }
    @media (max-width: $bp-sm) { grid-template-columns: 1fr; }
  }

  &__cap-item {
    border-top: 1px solid $border-light;
    padding-top: $sp-6;
  }

  &__cap-title {
    font-family: $font-display;
    font-size: $text-base;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: $off-black;
    margin-bottom: $sp-4;
  }

  &__cap-list {
    display: flex;
    flex-direction: column;
    gap: $sp-2;
  }

  &__cap-li { color: $muted; }

  &__cred-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: $sp-8;
    padding-top: $sp-10;

    @media (max-width: $bp-md) { grid-template-columns: 1fr; }
  }

  &__cred-block {
    border-top: 1px solid $border-light;
    padding-top: $sp-4;
  }

  &__cred-value {
    margin-top: $sp-3;
    font-family: $font-serif;
    font-style: italic;
    font-size: $text-lg;
    font-weight: 300;
    color: $off-black;
  }
}
</style>
