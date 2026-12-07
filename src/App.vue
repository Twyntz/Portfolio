<script setup>
import { watchEffect } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import { t } from './i18n'

watchEffect(() => {
  document.title = t.value.meta.title
  document.querySelector('meta[name="description"]')?.setAttribute('content', t.value.meta.description)
})
</script>

<template>
  <a class="skip-link" href="#contenu">{{ t.skip }}</a>
  <SiteHeader />
  <main id="contenu" tabindex="-1">
    <RouterView />
  </main>
  <SiteFooter />
</template>

<style>
main:focus {
  outline: none;
}
</style>
