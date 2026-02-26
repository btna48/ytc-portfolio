<template>
  <div class="articles-page">
    <div class="container">

      <!-- Header -->
      <header class="articles-page__header">
        <span class="t-label">04 — Writing</span>
        <h1 class="articles-page__title">
          WRITING<br /><em>*Thoughts</em>
        </h1>
        <p class="articles-page__desc">
          設計思考、視覺文化觀察、品牌筆記。<br />
          <em>On design, brand, and the visual world.</em>
        </p>
      </header>

      <span class="rule" />

      <!-- Coming soon -->
      <div class="articles-page__coming-soon">
        <span class="t-label">Coming Soon</span>
        <p class="articles-page__coming-text">文章即將上線</p>
        <p class="articles-page__coming-sub">持續更新中——更多設計觀察與品牌思考，敬請期待。</p>
      </div>

      <!-- Article list -->
      <div class="articles-page__list">
        <RouterLink
          v-for="article in articles"
          :key="article.id"
          :to="`/articles/${article.slug}`"
          class="article-item"
        >
          <div class="article-item__left">
            <span class="article-item__date t-label">{{ formatDate(article.date) }}</span>
            <div class="article-item__tags">
              <span
                v-for="tag in article.tags"
                :key="tag"
                class="article-item__tag t-label"
              >{{ tag }}</span>
            </div>
          </div>
          <div class="article-item__main">
            <h2 class="article-item__title">{{ article.title }}</h2>
            <p class="article-item__excerpt">{{ article.excerpt }}</p>
          </div>
          <div class="article-item__right t-label">{{ article.readTime }}</div>
        </RouterLink>
      </div>

    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { articles } from '@/data/articles.js'
import { gsap } from 'gsap'

const formatDate = (dateStr) => {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

onMounted(() => {
  gsap.from('.articles-page__title', { y: 60, opacity: 0, duration: 1.2, ease: 'power4.out', delay: 0.1 })
  gsap.from('.articles-page__desc', { y: 20, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.4 })
  gsap.utils.toArray('.article-item').forEach((el, i) => {
    gsap.from(el, {
      y: 20, opacity: 0, duration: 0.8, ease: 'power3.out',
      delay: 0.3 + i * 0.1
    })
  })
})
</script>

<style lang="scss" scoped>
.articles-page {
  padding-top: 4.5rem;
  padding-bottom: $sp-32;

  &__header {
    display: flex;
    flex-direction: column;
    gap: $sp-6;
    padding-top: $sp-16;
    padding-bottom: $sp-12;
  }

  &__title {
    font-family: $font-display;
    font-size: clamp(3rem, 7vw, 6rem);
    font-weight: 900;
    letter-spacing: -0.03em;
    line-height: 0.9;
    color: $off-black;
    text-transform: uppercase;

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

  &__desc {
    font-family: $font-sans;
    font-size: $text-base;
    color: $muted;
    max-width: 480px;
    line-height: 1.8;

    em { font-family: $font-serif; font-style: italic; color: $off-black; }
  }

  &__coming-soon {
    display: flex;
    flex-direction: column;
    gap: $sp-3;
    padding: $sp-10 0;
    border-bottom: 1px solid $border-light;
    margin-bottom: $sp-4;
    color: $muted;
  }

  &__coming-text {
    font-family: $font-display;
    font-size: $text-xl;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: -0.02em;
    color: $off-black;
  }

  &__coming-sub {
    font-size: $text-sm;
    color: $muted;
  }

  &__list {
    display: flex;
    flex-direction: column;
  }
}

.article-item {
  display: grid;
  grid-template-columns: 180px 1fr 80px;
  gap: $sp-8;
  padding: $sp-10 0;
  border-bottom: 1px solid $border-light;
  align-items: start;

  &:hover .article-item__title { color: $muted; }

  @media (max-width: $bp-md) {
    grid-template-columns: 1fr;
    gap: $sp-3;
  }

  &__left {
    display: flex;
    flex-direction: column;
    gap: $sp-2;
    padding-top: $sp-1;
  }

  &__date { color: $light-muted; }

  &__tags {
    display: flex;
    flex-wrap: wrap;
    gap: $sp-1;
  }

  &__tag {
    color: $muted;
    padding: $sp-1 $sp-2;
    border: 1px solid $border-light;
  }

  &__main {
    display: flex;
    flex-direction: column;
    gap: $sp-3;
  }

  &__title {
    font-family: $font-display;
    font-size: clamp(1.25rem, 2.5vw, 2rem);
    font-weight: 700;
    letter-spacing: -0.02em;
    text-transform: uppercase;
    color: $off-black;
    transition: color $duration-fast;
    line-height: 1;
  }

  &__excerpt {
    font-family: $font-serif;
    font-style: italic;
    font-size: $text-base;
    color: $muted;
    line-height: 1.7;
  }

  &__right {
    text-align: right;
    color: $light-muted;
    padding-top: $sp-1;

    @media (max-width: $bp-md) { text-align: left; }
  }
}
</style>
