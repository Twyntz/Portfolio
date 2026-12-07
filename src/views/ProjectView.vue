<script setup>
import { computed, ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { t, lang } from '../i18n'
import { projects } from '../content/projects'
import FlowDiagram from '../components/FlowDiagram.vue'
import NotFoundView from './NotFoundView.vue'
import { revealTitle, drawRules, revealSteps, killAll } from '../motion'

const props = defineProps({ slug: { type: String, required: true } })
const base = import.meta.env.BASE_URL
const root = ref(null)
let tweens = []

const index = computed(() => projects.findIndex((p) => p.slug === props.slug))
const project = computed(() => {
  const p = projects[index.value]
  return p ? { ...p, ...p[lang.value] } : null
})
const neighbour = (offset) =>
  computed(() => {
    const p = projects[(index.value + offset + projects.length) % projects.length]
    return { slug: p.slug, title: p[lang.value].title }
  })
const prev = neighbour(-1)
const next = neighbour(1)

function animate() {
  killAll(tweens)
  if (!root.value) return
  revealTitle(root.value.querySelectorAll('.article__line > span'))
  tweens = [...drawRules(root.value), ...revealSteps(root.value)]
}

onMounted(animate)
watch(() => props.slug, () => nextTick(animate))
onBeforeUnmount(() => killAll(tweens))
</script>

<template>
  <NotFoundView v-if="!project" />
  <article v-else ref="root" class="article wrap" :aria-labelledby="'titre-' + project.slug">
    <nav class="article__back meta" :aria-label="t.project.back">
      <RouterLink :to="{ path: '/', hash: '#sommaire' }">{{ t.project.back }}</RouterLink>
    </nav>

    <header class="article__head">
      <p class="section-label"><b>{{ String(index + 1).padStart(2, '0') }}</b> {{ project.kicker }}</p>
      <h1 :id="'titre-' + project.slug" class="article__title">
        <span class="article__line"><span>{{ project.title }}</span></span>
      </h1>
      <span class="mark" aria-hidden="true"></span>
      <p class="article__summary">{{ project.summary }}</p>
      <dl class="article__facts meta">
        <div><dt>{{ t.project.company }}</dt><dd>{{ project.company }}</dd></div>
        <div><dt>{{ t.project.period }}</dt><dd>{{ project.period }}</dd></div>
        <div><dt>{{ t.project.stack }}</dt><dd>{{ project.stack.join(', ') }}</dd></div>
      </dl>
    </header>

    <hr class="rule rule--thick" data-rule />

    <div class="article__body">
      <section class="article__block">
        <h2 class="article__h2">{{ t.project.context }}</h2>
        <p class="article__lead">{{ project.context }}</p>
      </section>

      <figure v-if="project.image" class="article__figure">
        <img
          :src="base + project.image.src"
          :width="project.image.width"
          :height="project.image.height"
          :alt="project.imageAlt"
          fetchpriority="high"
        />
        <figcaption class="meta">{{ project.imageAlt }}</figcaption>
      </figure>

      <section class="article__block">
        <h2 class="article__h2">{{ t.project.did }}</h2>
        <ol class="article__did">
          <li v-for="item in project.did" :key="item">{{ item }}</li>
        </ol>
      </section>

      <div class="article__flows">
        <FlowDiagram :title="project.flowTitle" :steps="project.flow" />
        <FlowDiagram v-if="project.flow2" :title="project.flow2Title" :steps="project.flow2" />
      </div>

      <section class="article__block article__block--result">
        <h2 class="article__h2">{{ t.project.result }}</h2>
        <p class="article__result">{{ project.result }}</p>
      </section>

      <section class="article__block">
        <h2 class="article__h2">{{ t.project.shows }}</h2>
        <p>{{ project.shows }}</p>
      </section>
    </div>

    <hr class="rule" data-rule />
    <nav class="article__pager" :aria-label="lang === 'fr' ? 'Autres projets' : 'Other projects'">
      <RouterLink :to="`/projets/${prev.slug}`" class="article__pager-link">
        <span class="meta">{{ t.project.prev }}</span>
        <span class="article__pager-title">{{ prev.title }}</span>
      </RouterLink>
      <RouterLink :to="`/projets/${next.slug}`" class="article__pager-link article__pager-link--next">
        <span class="meta">{{ t.project.next }}</span>
        <span class="article__pager-title">{{ next.title }}</span>
      </RouterLink>
    </nav>
  </article>
</template>

<style scoped>
.article__back {
  padding-top: 1.25rem;
}

.article__back a {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
}

.article__head {
  display: grid;
  gap: 1.25rem;
  justify-items: start;
  padding-block: clamp(1.5rem, 5vw, 3.5rem) clamp(2rem, 5vw, 3.5rem);
  max-width: 60rem;
}

.article__title {
  font-size: clamp(2.75rem, 8vw, 6rem);
  line-height: 0.95;
  letter-spacing: -0.015em;
}

.article__line {
  display: block;
  padding-bottom: 0.08em;
}

.article__line.is-masked {
  overflow: hidden;
}

.article__line > span {
  display: block;
}

.article__summary {
  font-size: clamp(1.25rem, 2.2vw, 1.5rem);
  line-height: 1.45;
  max-width: var(--measure);
}

.article__facts {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 2.5rem;
  margin: 0;
}

.article__facts dt {
  color: var(--ink-soft);
}

.article__facts dd {
  margin: 0;
  color: var(--ink);
}

.article__body {
  display: grid;
  gap: clamp(2.5rem, 6vw, 4rem);
  padding-block: clamp(2rem, 5vw, 3.5rem);
}

.article__block {
  display: grid;
  grid-template-columns: minmax(0, 14rem) minmax(0, var(--measure));
  gap: 0.75rem 3rem;
}

.article__h2 {
  font-size: 1.4rem;
  font-weight: 500;
  font-style: italic;
}

.article__lead {
  font-size: 1.25rem;
  line-height: 1.55;
}

.article__did {
  list-style: none;
  counter-reset: did;
  display: grid;
  gap: 1rem;
}

.article__did li {
  counter-increment: did;
  display: grid;
  grid-template-columns: 2.25rem minmax(0, 1fr);
}

.article__did li::before {
  content: counter(did, decimal-leading-zero);
  font-family: var(--font-meta);
  font-size: 0.8125rem;
  color: var(--vermilion);
  padding-top: 0.3rem;
}

.article__figure {
  margin: 0;
  max-width: 56rem;
}

.article__figure img {
  width: 100%;
  border: 1px solid var(--ink);
}

.article__figure figcaption {
  margin-top: 0.6rem;
}

.article__flows {
  display: grid;
  gap: 1.5rem;
}

.article__result {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.6rem, 3.4vw, 2.5rem);
  line-height: 1.15;
}

.article__pager {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem 3rem;
  padding-block: 1.5rem;
}

.article__pager-link {
  display: grid;
  gap: 0.35rem;
  text-decoration: none;
  min-height: 44px;
}

.article__pager-link--next {
  text-align: right;
}

.article__pager-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.25rem, 2.5vw, 1.75rem);
  line-height: 1.15;
}

.article__pager-link:hover .article__pager-title {
  text-decoration: underline;
  text-decoration-color: var(--vermilion);
  text-decoration-thickness: 2px;
}

@media (max-width: 760px) {
  .article__block {
    grid-template-columns: 1fr;
  }

  .article__pager {
    grid-template-columns: 1fr;
  }

  .article__pager-link--next {
    text-align: left;
  }
}
</style>
