<script setup>
import { t } from '../i18n'
import { links } from '../content/site'
</script>

<template>
  <footer class="colophon">
    <hr class="rule rule--thick" />
    <div class="wrap colophon__inner">
      <p class="meta">© 2026 Téo Ulgen</p>
      <p class="meta">{{ t.footer.colophon }}</p>
      <a class="meta" :href="links.source" target="_blank" rel="noopener">{{ t.footer.source }}</a>
    </div>
  </footer>
</template>

<style scoped>
.colophon {
  margin-top: clamp(4rem, 10vw, 8rem);
}

.colophon__inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem 2rem;
  padding-block: 1.25rem 2rem;
}

.colophon a {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
}

@media (max-width: 760px) {
  .colophon__inner {
    flex-direction: column;
  }
}
</style>
