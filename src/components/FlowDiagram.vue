<script setup>
// Schéma de flux d'un projet : explique le circuit, étape par étape (DESIGN.md, section 5).
defineProps({
  title: { type: String, required: true },
  steps: { type: Array, required: true }
})
</script>

<template>
  <figure class="flow" data-flow>
    <figcaption class="meta">{{ title }}</figcaption>
    <ol class="flow__steps">
      <li v-for="(step, i) in steps" :key="step" class="flow__step" data-step>
        <span class="flow__num">{{ String(i + 1).padStart(2, '0') }}</span>
        <span class="flow__label">{{ step }}</span>
      </li>
    </ol>
  </figure>
</template>

<style scoped>
.flow {
  margin: 0;
  background: var(--paper-deep);
  padding: clamp(1rem, 3vw, 1.75rem);
}

.flow__steps {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(9.5rem, 1fr));
  gap: 0;
  margin-top: 1rem;
  counter-reset: none;
}

.flow__step {
  position: relative;
  padding: 0.9rem 1.5rem 0.9rem 0;
  border-top: 1px solid var(--ink);
}

/* La flèche entre deux étapes : elle porte le sens de lecture du flux. */
.flow__step:not(:last-child)::after {
  content: '';
  position: absolute;
  top: -5px;
  right: 0.6rem;
  width: 9px;
  height: 9px;
  border-top: 1px solid var(--ink);
  border-right: 1px solid var(--ink);
  transform: rotate(45deg);
}

.flow__num {
  display: block;
  font-family: var(--font-meta);
  font-size: 0.8125rem;
  color: var(--vermilion);
}

.flow__label {
  display: block;
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 1.125rem;
  line-height: 1.25;
  margin-top: 0.25rem;
}

@media (max-width: 640px) {
  .flow__steps {
    grid-template-columns: 1fr;
  }

  .flow__step:not(:last-child)::after {
    top: auto;
    bottom: -5px;
    right: auto;
    left: 0.6rem;
    transform: rotate(135deg);
  }

  .flow__step {
    padding-left: 0;
  }
}
</style>
