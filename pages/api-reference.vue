<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
    <!-- Hero -->
    <header class="bg-gradient-to-br from-sky-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-900 dark:to-slate-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <p class="text-sm font-semibold uppercase tracking-wide text-sky-700 dark:text-sky-300">{{ $t('apiref.hero.eyebrow') }}</p>
        <h1 class="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-balance max-w-3xl">{{ $t('apiref.hero.title') }}</h1>
        <p class="mt-5 text-lg text-gray-600 dark:text-gray-300 max-w-2xl">{{ $t('apiref.hero.lead') }}</p>
        <div class="mt-8 flex flex-col sm:flex-row gap-3">
          <a :href="specUrl" download class="inline-flex justify-center items-center rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-5 py-3 font-semibold">{{ $t('apiref.hero.download') }}</a>
          <a href="https://editor.swagger.io/" target="_blank" rel="noopener noreferrer" class="inline-flex justify-center items-center rounded-xl border border-gray-300 dark:border-gray-700 px-5 py-3 font-semibold hover:bg-white dark:hover:bg-gray-800">{{ $t('apiref.hero.swagger') }}</a>
          <NuxtLink :to="localePath('/blog/hotel-api-authentication-api-keys')" class="inline-flex justify-center items-center rounded-xl border border-gray-300 dark:border-gray-700 px-5 py-3 font-semibold hover:bg-white dark:hover:bg-gray-800">{{ $t('apiref.hero.guide') }}</NuxtLink>
        </div>
      </div>
    </header>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <!-- Facts -->
      <section aria-labelledby="facts-title" class="reveal">
        <h2 id="facts-title" class="text-2xl sm:text-3xl font-bold tracking-tight">{{ $t('apiref.facts.title') }}</h2>
        <dl class="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div v-for="f in facts" :key="f.key" class="rounded-2xl bg-white dark:bg-gray-800 p-5 ring-1 ring-gray-200 dark:ring-gray-700">
            <dt class="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">{{ $t(`apiref.facts.${f.key}`) }}</dt>
            <dd class="mt-1 text-2xl font-bold">{{ f.value }}</dd>
          </div>
        </dl>
      </section>

      <!-- How to use -->
      <section aria-labelledby="how-title" class="mt-14 reveal">
        <h2 id="how-title" class="text-2xl sm:text-3xl font-bold tracking-tight">{{ $t('apiref.how.title') }}</h2>
        <ol class="mt-6 grid gap-4 md:grid-cols-2">
          <li v-for="(step, i) in howSteps" :key="i" class="flex gap-3 rounded-2xl bg-white dark:bg-gray-800 p-5 ring-1 ring-gray-200 dark:ring-gray-700">
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-600 text-white text-sm font-bold">{{ i + 1 }}</span>
            <span class="text-sm text-gray-700 dark:text-gray-300">{{ step }}</span>
          </li>
        </ol>
      </section>

      <!-- Authentication -->
      <section aria-labelledby="auth-title" class="mt-14 rounded-2xl bg-white dark:bg-gray-800 p-6 ring-1 ring-gray-200 dark:ring-gray-700 reveal">
        <h2 id="auth-title" class="text-2xl font-bold tracking-tight">{{ $t('apiref.auth.title') }}</h2>
        <p class="mt-3 text-gray-600 dark:text-gray-300 max-w-3xl">{{ $t('apiref.auth.text') }}</p>
        <NuxtLink :to="localePath('/blog/hotel-api-authentication-api-keys')" class="mt-4 inline-block text-sm font-semibold underline">{{ $t('apiref.auth.guide') }}</NuxtLink>
      </section>

      <!-- Quick start -->
      <section aria-labelledby="examples-title" class="mt-14 reveal">
        <h2 id="examples-title" class="text-2xl sm:text-3xl font-bold tracking-tight">{{ $t('apiref.examples.title') }}</h2>
        <div class="mt-6 grid gap-6 lg:grid-cols-2">
          <figure>
            <figcaption class="text-sm font-semibold mb-2">{{ $t('apiref.examples.curl') }}</figcaption>
            <pre class="rounded-2xl bg-gray-950 text-gray-100 p-5 text-xs sm:text-sm overflow-x-auto"><code>{{ curlExample }}</code></pre>
          </figure>
          <figure>
            <figcaption class="text-sm font-semibold mb-2">{{ $t('apiref.examples.node') }}</figcaption>
            <pre class="rounded-2xl bg-gray-950 text-gray-100 p-5 text-xs sm:text-sm overflow-x-auto"><code>{{ nodeExample }}</code></pre>
          </figure>
        </div>
      </section>

      <!-- Endpoints -->
      <section id="endpoints" aria-labelledby="endpoints-title" class="mt-14 scroll-mt-24">
        <h2 id="endpoints-title" class="text-2xl sm:text-3xl font-bold tracking-tight">{{ $t('apiref.endpoints.title') }}</h2>
        <p class="mt-2 text-gray-600 dark:text-gray-300 max-w-3xl">{{ $t('apiref.endpoints.lead') }}</p>
        <div class="mt-6 space-y-3">
          <details v-for="g in index.groups" :key="g.tag" class="group rounded-2xl bg-white dark:bg-gray-800 ring-1 ring-gray-200 dark:ring-gray-700 overflow-hidden">
            <summary class="cursor-pointer list-none flex items-center justify-between gap-4 p-5 font-semibold">
              <span>{{ g.tag }}</span>
              <span class="text-sm font-normal text-gray-500 dark:text-gray-400">{{ g.count }} {{ $t('apiref.endpoints.count') }} <span aria-hidden="true" class="group-open:rotate-45 inline-block transition-transform">+</span></span>
            </summary>
            <div class="overflow-x-auto border-t border-gray-200 dark:border-gray-700">
              <table class="min-w-full text-left text-sm">
                <thead class="bg-gray-50 dark:bg-gray-900/60 text-xs uppercase text-gray-500 dark:text-gray-400">
                  <tr>
                    <th scope="col" class="px-4 py-2">{{ $t('apiref.endpoints.method') }}</th>
                    <th scope="col" class="px-4 py-2">{{ $t('apiref.endpoints.path') }}</th>
                    <th scope="col" class="px-4 py-2 hidden md:table-cell">{{ $t('apiref.endpoints.summary') }}</th>
                    <th scope="col" class="px-4 py-2 hidden sm:table-cell">{{ $t('apiref.endpoints.permission') }}</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
                  <tr v-for="op in g.operations" :key="op.method + op.path" class="align-top">
                    <td class="px-4 py-2"><span class="rounded px-2 py-0.5 text-xs font-bold font-mono" :class="methodClass[op.method]">{{ op.method }}</span></td>
                    <td class="px-4 py-2 font-mono text-xs break-all">{{ op.path }}</td>
                    <td class="px-4 py-2 hidden md:table-cell">{{ op.summary }}</td>
                    <td class="px-4 py-2 hidden sm:table-cell font-mono text-xs">{{ op.permission || $t('apiref.endpoints.none') }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </section>

      <!-- FAQ -->
      <section aria-labelledby="faq-title" class="mt-14">
        <h2 id="faq-title" class="text-2xl sm:text-3xl font-bold tracking-tight">{{ $t('apiref.faq.title') }}</h2>
        <div class="mt-6 divide-y divide-gray-200 dark:divide-gray-800 rounded-2xl bg-white dark:bg-gray-800 ring-1 ring-gray-200 dark:ring-gray-700">
          <details v-for="i in 4" :key="i" name="api-faq" class="group p-5" :open="i === 1">
            <summary class="cursor-pointer font-semibold list-none flex justify-between gap-4">
              {{ $t(`apiref.faq.items.${i - 1}.q`) }} <span aria-hidden="true" class="text-sky-600 group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p class="mt-3 text-sm text-gray-600 dark:text-gray-300">{{ $t(`apiref.faq.items.${i - 1}.a`) }}</p>
          </details>
        </div>
      </section>

      <section class="mt-14 rounded-3xl bg-sky-600 text-white p-8 sm:p-10">
        <h2 class="text-2xl font-bold tracking-tight">{{ $t('apiref.cta.title') }}</h2>
        <p class="mt-2 text-sky-50 max-w-2xl">{{ $t('apiref.cta.text') }}</p>
        <div class="mt-6 flex flex-wrap gap-3">
          <NuxtLink :to="localePath('/contact')" class="rounded-xl bg-white text-sky-700 px-5 py-3 font-semibold">{{ $t('apiref.cta.talk') }}</NuxtLink>
          <NuxtLink :to="localePath('/blog')" class="rounded-xl border border-white/60 px-5 py-3 font-semibold">{{ $t('apiref.cta.guides') }}</NuxtLink>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import index from '~/data/openapi-index.json'

const { t } = useI18n()
const localePath = useLocalePath()
const { setSEO, setBreadcrumbs, setFAQStructuredData } = useSEO()

const specUrl = '/openapi/hotelier-tools-openapi.json'

setSEO('apiref', {
  title: t('apiref.meta.title'),
  description: t('apiref.meta.description'),
  ogTitle: t('apiref.meta.ogTitle'),
  ogDescription: t('apiref.meta.ogDescription'),
  ogType: 'website',
})
setBreadcrumbs([
  { name: t('nav.home'), url: '/' },
  { name: t('apiref.hero.title'), url: '/api-reference' },
])

const facts = [
  { key: 'version', value: index.version },
  { key: 'openapi', value: index.openapi },
  { key: 'paths', value: index.pathCount },
  { key: 'operations', value: index.operationCount },
  { key: 'groups', value: index.groupCount },
  { key: 'auth', value: t('apiref.facts.auth_value') },
  { key: 'servers', value: index.servers[1] ?? index.servers[0] },
  { key: 'rate', value: t('apiref.facts.rate_value') },
]

const howSteps = [0, 1, 2, 3].map(i => t(`apiref.how.steps.${i}`))

const methodClass: Record<string, string> = {
  GET: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200',
  POST: 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-200',
  PUT: 'bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200',
  PATCH: 'bg-violet-100 text-violet-900 dark:bg-violet-900/50 dark:text-violet-200',
  DELETE: 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-200',
}

// Code samples are code and stay in English.
const curlExample = `export HT_API_KEY="htk_YOUR_KEY"

curl -s "https://dashboard.hotelier.tools/api/v1/account/context" \\
  -H "Authorization: Bearer $HT_API_KEY"

curl -s "https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-03-01&endDate=2027-03-07&limit=100" \\
  -H "Authorization: Bearer $HT_API_KEY"`

const nodeExample = `const res = await fetch(
  "https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-03-01&endDate=2027-03-07&limit=100",
  { headers: { Authorization: \`Bearer \${process.env.HT_API_KEY}\` } }
);
const body = await res.json();
if (!res.ok) throw new Error(\`\${res.status} \${body.data?.code ?? ""}\`);
console.log(body.count, body.data);`

// Structured data: the API as an APIReference, its FAQ, and the spec as a downloadable distribution.
useHead(() => ({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'APIReference',
          name: index.title,
          description: t('apiref.meta.description'),
          url: `https://hotelier.tools${localePath('/api-reference')}`,
          version: index.version,
          encodingFormat: 'application/vnd.oai.openapi+json',
          programmingModel: 'REST',
          assemblyDescription: `${index.pathCount} paths, ${index.operationCount} operations, ${index.groupCount} groups`,
          distribution: [{
            '@type': 'DataDownload',
            encodingFormat: 'application/json',
            contentUrl: `https://hotelier.tools${specUrl}`,
          }],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [0, 1, 2, 3].map(i => ({
            '@type': 'Question',
            name: t(`apiref.faq.items.${i}.q`),
            acceptedAnswer: { '@type': 'Answer', text: t(`apiref.faq.items.${i}.a`) },
          })),
        },
      ],
    }),
  }],
}))
</script>

<style scoped>
/* Motion is opt-in: sections reveal on scroll only when the visitor allows motion. */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .reveal {
      animation: reveal-up linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 35%;
    }
  }
}
@keyframes reveal-up {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: none; }
}
</style>
