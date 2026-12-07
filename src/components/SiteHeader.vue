<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { t, lang, toggleLang } from '../i18n'
import { links } from '../content/site'

const open = ref(false)
const route = useRoute()
const base = import.meta.env.BASE_URL

watch(() => route.fullPath, () => (open.value = false))

function onKey(e) {
  if (e.key === 'Escape') open.value = false
}
</script>

<template>
  <header class="masthead" @keydown="onKey">
    <div class="wrap masthead__bar">
      <RouterLink to="/" class="masthead__name" :aria-label="`Téo Ulgen, ${t.nav.home}`">Téo Ulgen</RouterLink>

      <button
        class="masthead__toggle"
        type="button"
        :aria-expanded="open"
        aria-controls="menu-principal"
        @click="open = !open"
      >
        {{ open ? (lang === 'fr' ? 'Fermer' : 'Close') : 'Menu' }}
      </button>

      <nav id="menu-principal" class="masthead__nav" :class="{ 'is-open': open }" :aria-label="lang === 'fr' ? 'Navigation principale' : 'Main navigation'">
        <RouterLink :to="{ path: '/', hash: '#sommaire' }">{{ t.nav.work }}</RouterLink>
        <RouterLink :to="{ path: '/', hash: '#parcours' }">{{ t.nav.path }}</RouterLink>
        <RouterLink :to="{ path: '/', hash: '#contact' }">{{ t.nav.contact }}</RouterLink>
        <a :href="base + links.cv" target="_blank" rel="noopener">{{ t.nav.cv }}</a>
        <button type="button" class="masthead__lang" :aria-label="t.nav.lang" @click="toggleLang">
          <span :class="{ on: lang === 'fr' }">FR</span><span aria-hidden="true"> / </span><span :class="{ on: lang === 'en' }">EN</span>
        </button>
      </nav>
    </div>
    <hr class="rule" />
  </header>
</template>

<style scoped>
.masthead {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--paper);
}

.masthead__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 4rem;
}

.masthead__name {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.375rem;
  text-decoration: none;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
}

.masthead__nav {
  display: flex;
  align-items: center;
  gap: clamp(1rem, 2.5vw, 2rem);
  font-family: var(--font-meta);
  font-size: 0.875rem;
}

.masthead__nav a {
  text-decoration: none;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
}

.masthead__nav a:hover {
  text-decoration: underline;
  text-decoration-color: var(--vermilion);
  text-decoration-thickness: 2px;
}

.masthead__lang {
  min-height: 44px;
  min-width: 44px;
  padding: 0 0.25rem;
  border: 0;
  background: none;
  font-family: var(--font-meta);
  font-size: 0.875rem;
  color: var(--ink-soft);
}

.masthead__lang .on {
  color: var(--ink);
  text-decoration: underline;
  text-decoration-color: var(--vermilion);
  text-decoration-thickness: 2px;
  text-underline-offset: 0.3em;
}

.masthead__lang:hover {
  color: var(--ink);
}

.masthead__toggle {
  display: none;
  min-height: 44px;
  padding: 0 0.9rem;
  border: 1px solid var(--ink);
  background: none;
  font-family: var(--font-meta);
  font-size: 0.875rem;
}

.masthead__toggle:hover {
  background: var(--ink);
  color: var(--paper);
}

@media (max-width: 760px) {
  .masthead__bar {
    flex-wrap: wrap;
  }

  .masthead__toggle {
    display: inline-flex;
    align-items: center;
  }

  .masthead__nav {
    display: none;
    width: 100%;
    flex-direction: column;
    align-items: flex-start;
    gap: 0;
    padding-bottom: 0.75rem;
    font-size: 1rem;
  }

  .masthead__nav.is-open {
    display: flex;
  }

  .masthead__nav > * {
    width: 100%;
    border-top: 1px solid var(--paper-deep);
  }

  .masthead__lang {
    justify-content: flex-start;
    text-align: left;
  }
}
</style>
