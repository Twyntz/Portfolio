<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'
import { t, lang } from '../i18n'
import { projects } from '../content/projects'
import { links } from '../content/site'
import { revealTitle, drawRules, killAll } from '../motion'

const base = import.meta.env.BASE_URL
const root = ref(null)
let tweens = []

const featured = computed(() => ({ ...projects[0], ...projects[0][lang.value] }))
const others = computed(() => projects.slice(1).map((p) => ({ ...p, ...p[lang.value] })))

onMounted(() => {
  revealTitle(root.value.querySelectorAll('.cover__line > span'))
  tweens = drawRules(root.value)
})
onBeforeUnmount(() => killAll(tweens))
</script>

<template>
  <div ref="root">
    <!-- Couverture -->
    <section class="cover wrap" aria-labelledby="titre">
      <h1 id="titre" class="cover__title" :aria-label="t.cover.title.join(' ')">
        <span v-for="line in t.cover.title" :key="line" class="cover__line"><span>{{ line }}</span></span>
      </h1>
      <div class="cover__aside">
        <span class="mark" aria-hidden="true"></span>
        <p class="cover__lede">{{ t.cover.lede }}</p>
        <p class="meta">{{ t.cover.status }}</p>
        <div class="cover__actions">
          <a class="link-button link-button--solid" href="#a-la-une">{{ t.cover.ctaWork }}</a>
          <a class="link-button" :href="base + links.cv" target="_blank" rel="noopener">{{ t.cover.ctaCv }}</a>
        </div>
      </div>
    </section>

    <!-- À la une -->
    <section id="a-la-une" class="wrap featured" aria-labelledby="titre-une">
      <hr class="rule rule--thick" data-rule />
      <p class="section-label"><b>01</b> {{ t.featured.label }}</p>
      <div class="featured__grid">
        <div class="featured__text">
          <p class="meta">{{ featured.kicker }} · {{ featured.period }}</p>
          <h2 id="titre-une" class="featured__title">{{ featured.title }}</h2>
          <p class="featured__summary">{{ featured.summary }}</p>
          <p class="featured__result">{{ featured.result }}</p>
          <RouterLink class="link-button" :to="`/projets/${featured.slug}`">{{ t.featured.read }}</RouterLink>
        </div>
        <figure class="featured__figure">
          <img
            :src="base + featured.image.src"
            :width="featured.image.width"
            :height="featured.image.height"
            :alt="featured.imageAlt"
            fetchpriority="high"
          />
          <figcaption class="meta">{{ featured.imageAlt }}</figcaption>
        </figure>
      </div>
    </section>

    <!-- Sommaire -->
    <section id="sommaire" class="wrap contents" aria-labelledby="titre-sommaire">
      <hr class="rule" data-rule />
      <h2 id="titre-sommaire" class="section-label"><b>02</b> {{ t.index.label }}</h2>
      <ol class="contents__list">
        <li v-for="(p, i) in others" :key="p.slug" class="contents__item">
          <span class="contents__num" aria-hidden="true">{{ String(i + 2).padStart(2, '0') }}</span>
          <div class="contents__main">
            <h3 class="contents__title">
              <RouterLink :to="`/projets/${p.slug}`" class="contents__link">{{ p.title }}</RouterLink>
            </h3>
            <p class="contents__summary">{{ p.summary }}</p>
          </div>
          <p class="meta contents__meta">
            {{ p.kicker }}<br />{{ p.company }} · {{ p.period }}<br />{{ p.stack.join(', ') }}
          </p>
        </li>
      </ol>
    </section>

    <!-- Les faits -->
    <section class="wrap facts" aria-labelledby="titre-faits">
      <hr class="rule" data-rule />
      <h2 id="titre-faits" class="section-label"><b>03</b> {{ t.facts.label }}</h2>
      <div class="facts__grid">
        <p v-for="f in t.facts.items" :key="f.value" class="fact">
          <span class="fact__value">{{ f.value }}</span>
          <span class="fact__text">{{ f.text }}</span>
        </p>
      </div>
    </section>

    <!-- Portrait -->
    <section class="wrap portrait" aria-labelledby="titre-portrait">
      <hr class="rule" data-rule />
      <h2 id="titre-portrait" class="section-label"><b>04</b> {{ t.portrait.label }}</h2>
      <div class="portrait__grid">
        <img class="portrait__photo" :src="base + 'img/teo.webp'" width="480" height="480" :alt="t.portrait.photoAlt" loading="lazy" />
        <div class="portrait__text">
          <p v-for="para in t.portrait.paragraphs" :key="para">{{ para }}</p>
        </div>
        <blockquote class="portrait__quote">
          <p>{{ lang === 'fr' ? `« ${t.portrait.quote} »` : `“${t.portrait.quote}”` }}</p>
          <footer class="meta">{{ t.portrait.quoteSource }}</footer>
        </blockquote>
      </div>
    </section>

    <!-- Parcours -->
    <section id="parcours" class="wrap path" aria-labelledby="titre-parcours">
      <hr class="rule" data-rule />
      <h2 id="titre-parcours" class="section-label"><b>05</b> {{ t.path.label }}</h2>
      <div class="path__grid">
        <div v-for="block in [{ title: t.path.workTitle, rows: t.path.work }, { title: t.path.schoolTitle, rows: t.path.school }]" :key="block.title">
          <h3 class="path__title">{{ block.title }}</h3>
          <dl class="path__list">
            <div v-for="row in block.rows" :key="row.role + row.years" class="path__row">
              <dt class="meta">{{ row.years }}</dt>
              <dd>
                <strong>{{ row.role }}</strong>
                <span>{{ row.place }}</span>
                <span v-if="row.note" class="meta">{{ row.note }}</span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- Boîte à outils -->
    <section class="wrap tools" aria-labelledby="titre-outils">
      <hr class="rule" data-rule />
      <h2 id="titre-outils" class="section-label"><b>06</b> {{ t.tools.label }}</h2>
      <div class="tools__cols">
        <div v-for="g in t.tools.groups" :key="g.name" class="tools__group">
          <h3 class="tools__name">{{ g.name }}</h3>
          <ul class="tools__items">
            <li v-for="item in g.items" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="wrap contact" aria-labelledby="titre-contact">
      <hr class="rule" data-rule />
      <p class="section-label"><b>07</b> {{ t.contact.label }}</p>
      <h2 id="titre-contact" class="contact__title">
        <a :href="`mailto:${links.email}`">{{ t.contact.title }}</a>
      </h2>
      <p class="contact__text">{{ t.contact.text }}</p>
      <ul class="contact__links meta">
        <li><a :href="`mailto:${links.email}`">{{ links.email }}</a></li>
        <li><a :href="links.linkedin" target="_blank" rel="noopener">{{ t.contact.linkedin }}</a></li>
        <li><a :href="links.github" target="_blank" rel="noopener">{{ t.contact.github }}</a></li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
/* Couverture : le titre géant est le point focal de la page. */
.cover {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
  align-items: end;
  gap: 2rem 3rem;
  padding-block: clamp(3rem, 9vw, 7rem) clamp(3rem, 7vw, 5.5rem);
}

.cover__title {
  font-size: clamp(3.5rem, 11vw, 9rem);
  line-height: 0.92;
  letter-spacing: -0.02em;
}

.cover__line {
  display: block;
  padding-bottom: 0.06em;
}

.cover__line.is-masked {
  overflow: hidden;
}

.cover__line > span {
  display: block;
}

.cover__line:last-child {
  font-style: italic;
  font-weight: 500;
}

.cover__aside {
  display: grid;
  gap: 1.1rem;
  max-width: 30rem;
}

.cover__lede {
  font-size: 1.25rem;
  line-height: 1.5;
}

.cover__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 0.5rem;
}

/* À la une */
.featured__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr);
  gap: 2rem 3.5rem;
  padding-block: 1.5rem clamp(3rem, 7vw, 5rem);
  align-items: start;
}

.featured__text {
  display: grid;
  gap: 1rem;
  justify-items: start;
}

.featured__title {
  font-size: clamp(2.25rem, 5vw, 3.75rem);
}

.featured__summary {
  font-size: 1.25rem;
  line-height: 1.5;
  max-width: var(--measure);
}

.featured__result {
  font-family: var(--font-display);
  font-style: italic;
  font-weight: 500;
  font-size: 1.25rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--ink);
}

.featured__figure {
  margin: 0;
}

.featured__figure img {
  width: 100%;
  border: 1px solid var(--ink);
}

.featured__figure figcaption {
  margin-top: 0.6rem;
}

/* Sommaire : une liste de presse, pas des cartes. */
.contents__list {
  list-style: none;
  margin-top: 1rem;
}

.contents__item {
  position: relative;
  display: grid;
  grid-template-columns: 4rem minmax(0, 1fr) minmax(0, 15rem);
  gap: 0.5rem 2rem;
  padding-block: 1.5rem;
  border-top: 1px solid var(--paper-deep);
  transition: background 0.2s ease;
}

.contents__item:hover {
  background: var(--paper-deep);
}

.contents__num {
  font-family: var(--font-display);
  font-weight: 500;
  font-style: italic;
  font-size: 2rem;
  line-height: 1;
  color: var(--vermilion);
}

.contents__title {
  font-size: clamp(1.6rem, 3.2vw, 2.4rem);
}

.contents__link {
  text-decoration: none;
}

/* Toute la ligne du sommaire est cliquable. */
.contents__link::after {
  content: '';
  position: absolute;
  inset: 0;
}

.contents__item:hover .contents__link {
  text-decoration: underline;
  text-decoration-color: var(--vermilion);
  text-decoration-thickness: 2px;
}

.contents__summary {
  margin-top: 0.6rem;
  max-width: var(--measure);
}

.contents__meta {
  align-self: end;
}

/* Les faits : trois citations typographiques séparées par des filets verticaux. */
.facts__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  padding-block: 1.5rem clamp(3rem, 7vw, 5rem);
}

.fact {
  display: grid;
  align-content: start;
  gap: 0.75rem;
  padding: 0.5rem 1.75rem 0.5rem 0;
}

.fact + .fact {
  padding-left: 1.75rem;
  border-left: 1px solid var(--ink);
}

.fact__value {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(2.5rem, 5vw, 4rem);
  line-height: 1;
  white-space: nowrap;
}

.fact__text {
  max-width: 22rem;
}

/* Portrait */
.portrait__grid {
  display: grid;
  grid-template-columns: 11rem minmax(0, 1fr) minmax(0, 1fr);
  gap: 2rem 3rem;
  padding-block: 1.5rem clamp(3rem, 7vw, 5rem);
  align-items: start;
}

.portrait__photo {
  width: 11rem;
  height: 11rem;
  object-fit: cover;
  filter: grayscale(1) contrast(1.05);
  border-radius: 50%;
}

.portrait__text {
  display: grid;
  gap: 1rem;
  max-width: var(--measure);
}

.portrait__quote {
  margin: 0;
  display: grid;
  gap: 0.75rem;
}

.portrait__quote p {
  font-family: var(--font-display);
  font-style: italic;
  font-weight: 500;
  font-size: clamp(1.4rem, 2.4vw, 1.9rem);
  line-height: 1.25;
}

/* Parcours */
.path__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem 4rem;
  padding-block: 1.5rem clamp(3rem, 7vw, 5rem);
}

.path__title {
  font-size: 1.6rem;
  font-weight: 500;
  margin-bottom: 0.75rem;
}

.path__row {
  display: grid;
  grid-template-columns: 7.5rem minmax(0, 1fr);
  gap: 1rem;
  padding-block: 0.9rem;
  border-top: 1px solid var(--paper-deep);
}

.path__row dt {
  padding-top: 0.2rem;
}

.path__row dd {
  margin: 0;
  display: grid;
  gap: 0.15rem;
}

.path__row strong {
  font-weight: 600;
}

/* Boîte à outils : des listes groupées, sans logos ni notes. */
.tools__cols {
  columns: 3 16rem;
  column-gap: 3rem;
  padding-block: 1.5rem clamp(3rem, 7vw, 5rem);
}

.tools__group {
  break-inside: avoid;
  margin-bottom: 1.75rem;
}

.tools__name {
  font-size: 1.25rem;
  font-weight: 500;
  font-style: italic;
  margin-bottom: 0.5rem;
}

.tools__items {
  list-style: none;
}

.tools__items li {
  padding-block: 0.15rem;
}

/* Contact */
.contact {
  padding-bottom: 1rem;
}

.contact__title {
  font-size: clamp(3rem, 10vw, 8rem);
  line-height: 0.95;
  margin-top: 1.5rem;
}

.contact__title a {
  text-decoration: none;
}

.contact__title a:hover {
  text-decoration: underline;
  text-decoration-color: var(--vermilion);
  text-decoration-thickness: 0.06em;
}

.contact__text {
  margin-top: 1.25rem;
  font-size: 1.25rem;
}

.contact__links {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 2rem;
  margin-top: 1.25rem;
  font-size: 0.9375rem;
}

.contact__links a {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
}

@media (max-width: 900px) {
  .cover,
  .featured__grid,
  .path__grid {
    grid-template-columns: 1fr;
  }

  .portrait__grid {
    grid-template-columns: 8rem minmax(0, 1fr);
  }

  .portrait__photo {
    width: 8rem;
    height: 8rem;
  }

  .portrait__quote {
    grid-column: 1 / -1;
  }

  .contents__item {
    grid-template-columns: 3rem minmax(0, 1fr);
  }

  .contents__meta {
    grid-column: 2;
  }
}

@media (max-width: 640px) {
  .facts__grid {
    grid-template-columns: 1fr;
  }

  .fact,
  .fact + .fact {
    padding: 1.25rem 0;
    border-left: 0;
    border-top: 1px solid var(--ink);
  }

  .fact:first-child {
    border-top: 0;
  }

  .portrait__grid {
    grid-template-columns: 1fr;
  }

  .path__row {
    grid-template-columns: 1fr;
    gap: 0.25rem;
  }
}
</style>
