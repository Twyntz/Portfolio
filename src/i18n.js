import { ref, computed, watchEffect } from 'vue'
import { site } from './content/site'

const STORAGE_KEY = 'portfolio-lang'

function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'fr' || saved === 'en') return saved
  } catch {
    // Stockage indisponible (navigation privée stricte) : on garde le français.
  }
  return 'fr'
}

export const lang = ref(initialLang())
export const t = computed(() => site[lang.value])

export function toggleLang() {
  lang.value = lang.value === 'fr' ? 'en' : 'fr'
  try {
    localStorage.setItem(STORAGE_KEY, lang.value)
  } catch {
    // Le choix vaut alors pour la visite en cours seulement.
  }
}

watchEffect(() => {
  document.documentElement.lang = lang.value
})
