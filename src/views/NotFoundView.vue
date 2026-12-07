<script setup>
import { t } from '../i18n'
</script>

<template>
  <section class="missing wrap" aria-labelledby="titre-introuvable">
    <p class="section-label"><b>404</b></p>
    <h1 id="titre-introuvable" class="missing__title">{{ t.notFound.title }}</h1>
    <span class="mark" aria-hidden="true"></span>
    <p class="missing__text">{{ t.notFound.text }}</p>
    <RouterLink class="link-button" :to="{ path: '/', hash: '#sommaire' }">{{ t.notFound.back }}</RouterLink>
  </section>
</template>

<style scoped>
.missing {
  display: grid;
  gap: 1.25rem;
  justify-items: start;
  padding-block: clamp(3rem, 10vw, 8rem);
}

.missing__title {
  font-size: clamp(3rem, 9vw, 7rem);
}

.missing__text {
  font-size: 1.25rem;
  max-width: var(--measure);
}
</style>
