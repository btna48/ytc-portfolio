<template>
  <div class="home">

    <!-- ─── HERO ─────────────────────────────────────────── -->
    <section class="hero">
      <div class="hero__inner">

        <!-- Left: name + bio -->
        <div class="hero__left">
          <div class="hero__name">
            <h1 class="hero__line hero__line--sans">BETTINA</h1>
            <h1 class="hero__line hero__line--serif">*Chang</h1>
            <h1 class="hero__line hero__line--sans">STUDIO</h1>
          </div>

          <p class="hero__bio">
            — 品牌識別設計師，以極簡而有力的語言，<br />
            為品牌建構獨特的視覺個性。
          </p>
        </div>

        <!-- Right: photo placeholder -->
        <div class="hero__photo">
          <span class="hero__photo-label t-label">Bettina Chang</span>
        </div>

      </div>

      <!-- Bottom meta row -->
      <div class="hero__meta container">
        <div class="hero__meta-item">
          <span class="hero__meta-label t-label">Specialized in</span>
          <span class="hero__meta-value">Brand Identity</span>
        </div>
        <div class="hero__meta-item">
          <span class="hero__meta-label t-label">Empowering</span>
          <span class="hero__meta-value">Visual Systems</span>
        </div>
        <div class="hero__meta-item">
          <span class="hero__meta-label t-label">Based in</span>
          <span class="hero__meta-value">Taiwan</span>
        </div>
      </div>
    </section>

    <!-- ─── SELECTED WORKS ────────────────────────────────── -->
    <section class="works">

      <div class="works__header container">
        <span class="t-label">Selected Works</span>
        <RouterLink to="/works" class="works__all t-label">
          View All ({{ works.length }}) →
        </RouterLink>
      </div>

      <div
        v-for="(work, i) in featured"
        :key="work.id"
        class="work-panel"
      >
        <RouterLink :to="`/works/${work.slug}`" class="work-panel__inner">

          <!-- Left -->
          <div class="work-panel__left">
            <h2 class="work-panel__title">{{ work.title.toUpperCase() }}</h2>
            <span class="work-panel__counter t-label">(0{{ i + 1 }}/0{{ featured.length }})</span>
            <p class="work-panel__desc">{{ work.description }}</p>
            <div class="work-panel__service">
              <span class="t-label work-panel__service-label">Service:</span>
              <span class="work-panel__service-value">{{ work.category }}</span>
            </div>
            <span class="work-panel__cta t-label">VIEW</span>
          </div>

          <!-- Right: image -->
          <div class="work-panel__right">
            <div class="work-panel__img" :style="{ backgroundColor: work.color }">
              <img v-if="work.thumbnail" :src="work.thumbnail" :alt="work.title" loading="lazy" />
            </div>
            <span class="work-panel__view-rotated t-label">VIEW</span>
          </div>

        </RouterLink>
      </div>

    </section>

    <!-- ─── ABOUT TEASER ──────────────────────────────────── -->
    <section class="about-teaser">
      <div class="container">

        <div class="about-teaser__grid">

          <div class="about-teaser__left">
            <span class="t-label about-teaser__label">About</span>
            <h2 class="about-teaser__heading">
              DESIGN<br /><em>*Clarity</em>
            </h2>
          </div>

          <div class="about-teaser__right">
            <p class="about-teaser__bio">
              Bettina Chang 是一位專注於品牌識別與視覺設計的設計師，
              以極簡而有力的語言，為品牌建構獨特的視覺個性。
            </p>
            <p class="about-teaser__bio about-teaser__bio--en">
              Based in Taiwan, working across brand identity, editorial design,
              and visual systems. Every project begins with a question about clarity.
            </p>
            <RouterLink to="/about" class="about-teaser__link t-label">
              Read More →
            </RouterLink>
          </div>

        </div>

      </div>
    </section>

    <!-- ─── LATEST ARTICLES ───────────────────────────────── -->
    <section class="articles-teaser section">
      <span class="rule" />
      <div class="container">

        <div class="articles-teaser__header">
          <span class="t-label">Writing</span>
          <RouterLink to="/articles" class="t-label articles-teaser__all">
            All Articles →
          </RouterLink>
        </div>

        <div class="articles-teaser__list">
          <RouterLink
            v-for="article in articles"
            :key="article.id"
            :to="`/articles/${article.slug}`"
            class="article-row"
          >
            <span class="article-row__date t-label">{{ formatDate(article.date) }}</span>
            <h3 class="article-row__title">{{ article.title }}</h3>
            <span class="article-row__tag t-label">{{ article.tags[0] }}</span>
          </RouterLink>
        </div>

      </div>
    </section>

  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { works, getFeaturedWorks } from '@/data/works.js'
import { articles } from '@/data/articles.js'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const featured = getFeaturedWorks()

const formatDate = (dateStr) => {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

onMounted(() => {
  // Hero lines stagger
  gsap.from('.hero__line', {
    y: 100, opacity: 0, duration: 1.4,
    ease: 'power4.out', stagger: 0.16, delay: 0.05
  })
  gsap.from('.hero__bio', {
    opacity: 0, y: 20, duration: 1, ease: 'power3.out', delay: 0.75
  })
  gsap.from('.hero__photo', {
    opacity: 0, x: 40, duration: 1.2, ease: 'power3.out', delay: 0.2
  })
  gsap.from('.hero__meta-item', {
    opacity: 0, y: 16, duration: 0.9, ease: 'power3.out',
    stagger: 0.1, delay: 0.9
  })

  // Work panels scroll reveal
  gsap.utils.toArray('.work-panel').forEach((el) => {
    const img = el.querySelector('.work-panel__right')
    const title = el.querySelector('.work-panel__title')
    gsap.from(title, {
      scrollTrigger: { trigger: el, start: 'top 80%' },
      x: -40, opacity: 0, duration: 1, ease: 'power3.out'
    })
    gsap.from(img, {
      scrollTrigger: { trigger: el, start: 'top 80%' },
      x: 60, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 0.1
    })
  })

  // About teaser + articles
  gsap.utils.toArray('.about-teaser__left, .about-teaser__right, .article-row')
    .forEach((el) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 88%' },
        y: 28, opacity: 0, duration: 0.9, ease: 'power3.out'
      })
    })
})
</script>

<style lang="scss" scoped>
// ── HERO ──────────────────────────────────────────────────────
.hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding-top: 4.5rem; // header height

  &__inner {
    flex: 1;
    display: grid;
    grid-template-columns: 60fr 40fr;

    @media (max-width: $bp-md) {
      grid-template-columns: 1fr;
    }
  }

  &__left {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: $sp-16 $container-x $sp-12;
  }

  &__name {
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  &__line {
    display: block;
    line-height: 0.88;

    &--sans {
      font-family: $font-display;
      font-size: $text-hero;
      font-weight: 900;
      letter-spacing: -0.03em;
      text-transform: uppercase;
      color: $off-black;
    }

    &--serif {
      font-family: $font-serif;
      font-size: $text-hero;
      font-weight: 300;
      font-style: italic;
      letter-spacing: -0.01em;
      color: $light-muted;
      padding-left: 0.06em; // subtle indent like ref
    }
  }

  &__bio {
    font-family: $font-sans;
    font-size: $text-sm;
    color: $muted;
    line-height: 1.8;
    margin-top: $sp-10;
    max-width: 400px;
  }

  &__photo {
    background: $border-light;
    position: relative;
    display: flex;
    align-items: flex-end;
    padding: $sp-4;
    min-height: 60vh;

    @media (max-width: $bp-md) {
      min-height: 50vw;
    }
  }

  &__photo-label {
    color: $muted;
  }

  // Bottom meta row
  &__meta {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    border-top: 1px solid $border-light;
    padding-top: $sp-6;
    padding-bottom: $sp-6;

    @media (max-width: $bp-sm) {
      grid-template-columns: 1fr;
      gap: $sp-4;
    }
  }

  &__meta-item {
    display: flex;
    flex-direction: column;
    gap: $sp-1;

    &:not(:first-child) {
      border-left: 1px solid $border-light;
      padding-left: $sp-8;
    }
  }

  &__meta-label {
    color: $light-muted;
  }

  &__meta-value {
    font-family: $font-sans;
    font-size: $text-sm;
    color: $off-black;
  }
}

// ── WORK PANELS ───────────────────────────────────────────────
.works {
  &__header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    border-bottom: 1px solid $border-light;
    padding-top: $sp-16;
    padding-bottom: $sp-5;
  }

  &__all {
    color: $muted;
    transition: color $duration-fast $ease-out, letter-spacing 0.3s $ease-out;
    &:hover {
      color: $off-black;
      letter-spacing: 0.2em;
    }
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

  &__service {
    display: flex;
    flex-direction: column;
    gap: $sp-1;
    margin-top: $sp-6;
  }

  &__service-label {
    color: $light-muted;
  }

  &__service-value {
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

// ── ABOUT TEASER — dark ────────────────────────────────────────
.about-teaser {
  background: $bg-dark;
  padding-top: clamp($sp-20, 10vw, $sp-32);
  padding-bottom: clamp($sp-20, 10vw, $sp-32);

  &__label { color: rgba($white, 0.3); }

  &__grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: $sp-16;
    padding-top: $sp-8;

    @media (max-width: $bp-md) {
      grid-template-columns: 1fr;
      gap: $sp-10;
    }
  }

  &__heading {
    font-family: $font-display;
    font-size: clamp(3.5rem, 7vw, 7rem);
    font-weight: 900;
    line-height: 0.92;
    letter-spacing: -0.03em;
    color: $white;
    margin-top: $sp-4;
    text-transform: uppercase;

    em {
      display: block;
      font-family: $font-serif;
      font-style: italic;
      font-weight: 300;
      text-transform: none;
      color: rgba($white, 0.35);
      letter-spacing: -0.01em;
    }
  }

  &__right {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: $sp-6;
  }

  &__bio {
    font-family: $font-sans;
    font-size: $text-base;
    line-height: 1.85;
    color: rgba($white, 0.45);
  }

  &__bio--en {
    font-family: $font-serif;
    font-style: italic;
    font-size: $text-md;
    color: rgba($white, 0.7);
    line-height: 1.7;
  }

  &__link {
    width: fit-content;
    color: rgba($white, 0.45);
    border-bottom: 1px solid rgba($white, 0.2);
    padding-bottom: 2px;
    transition: color $duration-fast, border-color $duration-fast, letter-spacing 0.3s $ease-out;

    &:hover {
      color: $white;
      border-color: $white;
      letter-spacing: 0.2em;
    }
  }
}

// ── ARTICLES TEASER ───────────────────────────────────────────
.articles-teaser {
  &__header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    padding-top: $sp-16;
    margin-bottom: $sp-8;
  }

  &__all {
    color: $muted;
    transition: color $duration-fast, letter-spacing 0.3s $ease-out;
    &:hover {
      color: $off-black;
      letter-spacing: 0.2em;
    }
  }

  &__list { display: flex; flex-direction: column; }
}

.article-row {
  display: grid;
  grid-template-columns: 130px 1fr auto;
  align-items: baseline;
  gap: $sp-8;
  padding: $sp-7 0;
  border-bottom: 1px solid $border-light;

  &:hover .article-row__title { color: $muted; }

  &__date { color: $light-muted; }

  &__title {
    font-family: $font-serif;
    font-size: $text-lg;
    font-weight: 300;
    font-style: italic;
    color: $dark;
    transition: color $duration-fast;
    line-height: 1.3;
  }

  &__tag { color: $light-muted; text-align: right; }

  @media (max-width: $bp-md) {
    grid-template-columns: 1fr;
    gap: $sp-2;
    &__tag { display: none; }
  }
}
</style>
