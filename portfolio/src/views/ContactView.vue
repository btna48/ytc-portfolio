<template>
  <div class="contact">
    <div class="container">

      <header class="contact__header">
        <span class="t-label">05 — Contact</span>
        <h1 class="contact__title">
          LET'S<br /><em>*Talk</em>
        </h1>
      </header>

      <span class="rule" />

      <div class="contact__body">

        <!-- Left: Info -->
        <div class="contact__info">
          <div class="contact__info-block">
            <span class="t-label contact__info-label">Email</span>
            <a href="mailto:hello@ytcstudio.com" class="contact__info-value">
              hello@ytcstudio.com
            </a>
          </div>
          <div class="contact__info-block">
            <span class="t-label contact__info-label">Based in</span>
            <p class="contact__info-value">Taiwan</p>
          </div>
          <div class="contact__info-block">
            <span class="t-label contact__info-label">Social</span>
            <div class="contact__social">
              <a href="#" class="contact__social-link t-label" target="_blank" rel="noopener">Instagram</a>
              <a href="#" class="contact__social-link t-label" target="_blank" rel="noopener">Behance</a>
              <a href="#" class="contact__social-link t-label" target="_blank" rel="noopener">LinkedIn</a>
            </div>
          </div>
          <p class="contact__availability t-label">
            <span class="contact__avail-dot" />
            Available for new projects
          </p>
        </div>

        <!-- Right: Form -->
        <form class="contact__form" @submit.prevent="handleSubmit">
          <div class="form-field">
            <label class="t-label" for="name">Your Name</label>
            <input id="name" v-model="form.name" type="text" placeholder="姓名 / Name" required />
          </div>
          <div class="form-field">
            <label class="t-label" for="email">Email</label>
            <input id="email" v-model="form.email" type="email" placeholder="your@email.com" required />
          </div>
          <div class="form-field">
            <label class="t-label" for="project">Project Type</label>
            <input id="project" v-model="form.project" type="text" placeholder="Brand Identity / Packaging / ..." />
          </div>
          <div class="form-field">
            <label class="t-label" for="message">Message</label>
            <textarea id="message" v-model="form.message" rows="5" placeholder="Tell me about your project..." required />
          </div>
          <button type="submit" class="contact__submit t-label">
            {{ submitted ? 'Sent ✓' : 'Send Message →' }}
          </button>
        </form>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { gsap } from 'gsap'

const form = reactive({ name: '', email: '', project: '', message: '' })
const submitted = ref(false)

const handleSubmit = () => {
  console.log('Form submitted:', { ...form })
  submitted.value = true
  setTimeout(() => { submitted.value = false }, 3000)
}

onMounted(() => {
  gsap.from('.contact__title', { y: 60, opacity: 0, duration: 1.2, ease: 'power4.out', delay: 0.1 })
  gsap.from('.contact__info', { y: 30, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.35 })
  gsap.from('.contact__form', { y: 30, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.5 })
})
</script>

<style lang="scss" scoped>
.contact {
  padding-top: 4.5rem;
  padding-bottom: $sp-32;

  &__header {
    display: flex;
    flex-direction: column;
    gap: $sp-4;
    padding-top: $sp-16;
    padding-bottom: $sp-10;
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
    display: grid;
    grid-template-columns: 1fr 1.4fr;
    gap: $sp-16;
    padding-top: $sp-16;

    @media (max-width: $bp-md) {
      grid-template-columns: 1fr;
      gap: $sp-10;
    }
  }

  &__info {
    display: flex;
    flex-direction: column;
    gap: $sp-8;
  }

  &__info-block {
    display: flex;
    flex-direction: column;
    gap: $sp-2;
    border-top: 1px solid $border-light;
    padding-top: $sp-4;
  }

  &__info-label { color: $light-muted; }

  &__info-value {
    font-family: $font-serif;
    font-style: italic;
    font-weight: 300;
    font-size: $text-lg;
    color: $off-black;
    transition: color $duration-fast;

    &:hover { color: $muted; }
  }

  &__social {
    display: flex;
    flex-direction: column;
    gap: $sp-2;
  }

  &__social-link {
    color: $muted;
    width: fit-content;
    border-bottom: 1px solid transparent;
    transition: color $duration-fast, border-color $duration-fast, letter-spacing 0.3s $ease-out;

    &:hover {
      color: $off-black;
      border-color: $off-black;
      letter-spacing: 0.2em;
    }
  }

  &__availability {
    display: flex;
    align-items: center;
    gap: $sp-2;
    color: $muted;
  }

  &__avail-dot {
    display: block;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #3DB87A;
  }
}

.contact__form {
  display: flex;
  flex-direction: column;
  gap: $sp-6;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: $sp-2;

  label { color: $muted; }

  input, textarea {
    width: 100%;
    background: transparent;
    border: none;
    border-bottom: 1px solid $border-warm;
    padding: $sp-3 0;
    font-family: $font-sans;
    font-size: $text-base;
    color: $off-black;
    outline: none;
    resize: none;
    transition: border-color $duration-fast;

    &::placeholder { color: $light-muted; }
    &:focus { border-color: $off-black; }
  }
}

.contact__submit {
  align-self: flex-start;
  padding: $sp-3 $sp-8;
  border: 1px solid $off-black;
  color: $off-black;
  background: transparent;
  transition: background $duration-fast, color $duration-fast, letter-spacing 0.3s $ease-out;
  letter-spacing: 0.1em;
  margin-top: $sp-2;

  &:hover {
    background: $off-black;
    color: $cream;
    letter-spacing: 0.2em;
  }
}
</style>
