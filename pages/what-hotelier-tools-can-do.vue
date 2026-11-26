<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
    <!-- Hero -->
    <header class="bg-gradient-to-br from-emerald-50 via-white to-sky-50 dark:from-gray-900 dark:via-gray-900 dark:to-slate-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <p class="text-sm font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">{{ $t('hub.hero.eyebrow') }}</p>
        <h1 class="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-balance max-w-3xl">{{ $t('hub.hero.title') }}</h1>
        <p class="mt-5 text-lg text-gray-600 dark:text-gray-300 max-w-2xl">{{ $t('hub.hero.lead') }}</p>
        <div class="mt-8 flex flex-col sm:flex-row gap-3">
          <NuxtLink :to="localePath('/blog/hotelier-tools-first-day-setup-guide')" class="inline-flex justify-center rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 font-semibold">{{ $t('hub.hero.cta_setup') }}</NuxtLink>
          <NuxtLink :to="localePath('/blog/translate-hotel-setup-ai-every-guest-language')" class="inline-flex justify-center rounded-xl border border-gray-300 dark:border-gray-700 px-5 py-3 font-semibold hover:bg-white dark:hover:bg-gray-800">{{ $t('hub.hero.cta_translate') }}</NuxtLink>
        </div>
      </div>
    </header>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:grid lg:grid-cols-[14rem_1fr] lg:gap-12">
      <!-- Section nav: sticky on large screens, a horizontal scroller on small ones -->
      <nav :aria-label="$t('hub.nav.label')" class="section-nav lg:sticky lg:top-24 lg:self-start mb-10 lg:mb-0">
        <ul class="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible">
          <li v-for="s in sections" :key="s.id" class="shrink-0">
            <a :href="`#${s.id}`" class="block rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap ring-1 ring-gray-200 dark:ring-gray-700 hover:bg-white dark:hover:bg-gray-800 lg:ring-0">
              {{ $t(`hub.nav.${s.id}`) }}
            </a>
          </li>
          <li class="shrink-0">
            <a href="#faq" class="block rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap ring-1 ring-gray-200 dark:ring-gray-700 hover:bg-white dark:hover:bg-gray-800 lg:ring-0">{{ $t('hub.nav.faq') }}</a>
          </li>
        </ul>
      </nav>

      <main class="min-w-0">
        <section v-for="s in sections" :id="s.id" :key="s.id" :aria-labelledby="`${s.id}-title`" class="scroll-mt-24 mb-14 reveal" tabindex="-1">
          <h2 :id="`${s.id}-title`" class="text-2xl sm:text-3xl font-bold tracking-tight">{{ $t(`hub.sections.${s.id}.title`) }}</h2>
          <p class="mt-2 text-gray-600 dark:text-gray-300">{{ $t(`hub.sections.${s.id}.lead`) }}</p>
          <ul class="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <li v-for="item in s.items" :key="item">
              <NuxtLink :to="localePath(`/blog/${slugs[item]}`)"
                class="card group block h-full rounded-2xl bg-white dark:bg-gray-800 p-5 ring-1 ring-gray-200 dark:ring-gray-700 hover:ring-emerald-500 transition">
                <p class="font-semibold group-hover:text-emerald-700 dark:group-hover:text-emerald-300">{{ $t(`hub.items.${item}`) }} <span aria-hidden="true">&rarr;</span></p>
                <p class="mt-2 text-xs text-gray-500 dark:text-gray-400 font-mono break-all">{{ slugs[item] }}</p>
              </NuxtLink>
            </li>
          </ul>
        </section>

        <!-- FAQ: exclusive disclosure, native find-in-page and deep links -->
        <section id="faq" class="scroll-mt-24" aria-labelledby="faq-title" tabindex="-1">
          <h2 id="faq-title" class="text-2xl sm:text-3xl font-bold tracking-tight">{{ $t('hub.faq.title') }}</h2>
          <div class="mt-6 divide-y divide-gray-200 dark:divide-gray-800 rounded-2xl bg-white dark:bg-gray-800 ring-1 ring-gray-200 dark:ring-gray-700">
            <details v-for="i in 4" :key="i" name="hub-faq" class="group p-5 reveal" :open="i === 1">
              <summary class="cursor-pointer font-semibold list-none flex justify-between gap-4">
                {{ $t(`hub.faq.items.${i - 1}.q`) }} <span aria-hidden="true" class="text-emerald-600 group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p class="mt-3 text-sm text-gray-600 dark:text-gray-300">{{ $t(`hub.faq.items.${i - 1}.a`) }}</p>
            </details>
          </div>
        </section>

        <section class="mt-14 rounded-3xl bg-emerald-600 text-white p-8 sm:p-10">
          <h2 class="text-2xl font-bold tracking-tight">{{ $t('hub.cta.title') }}</h2>
          <p class="mt-2 text-emerald-50 max-w-2xl">{{ $t('hub.cta.text') }}</p>
          <div class="mt-6 flex flex-wrap gap-3">
            <NuxtLink :to="localePath('/contact')" class="rounded-xl bg-white text-emerald-700 px-5 py-3 font-semibold">{{ $t('hub.cta.talk') }}</NuxtLink>
            <NuxtLink :to="localePath('/webmcp')" class="rounded-xl border border-white/60 px-5 py-3 font-semibold">{{ $t('hub.cta.webmcp') }}</NuxtLink>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const { setSEO, setBreadcrumbs } = useSEO()

// Canonical, hreflang for every language and the share card come from the shared SEO helper.
setSEO('hub', {
  title: t('hub.meta.title'),
  description: t('hub.meta.description'),
  ogTitle: t('hub.meta.ogTitle'),
  ogDescription: t('hub.meta.ogDescription'),
  ogType: 'website',
})
setBreadcrumbs([
  { name: t('nav.home'), url: '/' },
  { name: t('hub.hero.title'), url: '/what-hotelier-tools-can-do' },
])

// Each card links to one guide. Slugs are the blog file names; labels come from hub.items.
const slugs: Record<string, string> = {
  setup: 'hotelier-tools-first-day-setup-guide',
  teach_ai: 'teach-hotel-ai-your-faq-and-house-notes',
  translate_setup: 'translate-hotel-setup-ai-every-guest-language',
  ai_replies: 'ai-replies-guest-messages',
  frontdesk_ai: 'ai-assistant-hotel-front-desk',
  booking_msgs: 'booking-com-guest-messages',
  expedia_msgs: 'expedia-guest-messages',
  whatsapp: 'whatsapp-little-hotelier',
  checks: 'automated-checks-little-hotelier-reservations',
  checklist: 'hotel-front-desk-checklist-automation',
  daily_lists: 'little-hotelier-daily-lists',
  extra_beds: 'extra-beds-and-cots-little-hotelier',
  checkin_links: 'online-check-in-links-little-hotelier',
  team: 'team-roles-permissions-little-hotelier',
  scheduled: 'scheduled-tasks-little-hotelier-automations',
  waitlist_queue: 'hotel-availability-requests-queue',
  company_invoice: 'invoice-in-company-name',
  download_invoices: 'download-all-little-hotelier-invoices',
  supplier_invoices: 'supplier-invoices-by-email',
  ai_invoices: 'ai-read-supplier-invoices-api',
  reminders: 'payment-reminders-little-hotelier',
  payment_links: 'little-hotelier-payment-links',
  expedia_collect: 'expedia-collect-payment-requests',
  competitors: 'competitor-prices-hotel-market',
  dynamic: 'dynamic-pricing-little-hotelier',
  commission: 'booking-com-commission',
  waitlist: 'hotel-waitlist-sold-out-dates',
  six_ways: 'ways-to-control-little-hotelier-with-ai-and-code',
  tools_list: 'hotelier-tools-mcp-tools-list',
  prompts: 'ai-prompts-little-hotelier-recipes',
  api: 'hotel-api-authentication-api-keys',
  n8n: 'n8n-daily-arrivals-email-little-hotelier',
  webmcp: 'webmcp-vs-mcp-vs-rest-api-which-to-use',
}

const sections = [
  { id: 'start', items: ['setup', 'teach_ai', 'translate_setup'] },
  { id: 'messaging', items: ['ai_replies', 'frontdesk_ai', 'booking_msgs', 'expedia_msgs', 'whatsapp'] },
  { id: 'front', items: ['checks', 'checklist', 'daily_lists', 'extra_beds', 'checkin_links', 'team', 'scheduled', 'waitlist_queue'] },
  { id: 'money', items: ['company_invoice', 'download_invoices', 'supplier_invoices', 'ai_invoices', 'reminders', 'payment_links', 'expedia_collect'] },
  { id: 'pricing', items: ['competitors', 'dynamic', 'commission', 'waitlist'] },
  { id: 'dev', items: ['six_ways', 'tools_list', 'prompts', 'api', 'n8n', 'webmcp'] },
]

// Structured data: a collection page with an item list of every guide on this page.
useHead(() => {
  const itemList = sections.flatMap(s => s.items).map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: t(`hub.items.${item}`),
    url: `https://hotelier.tools${localePath(`/blog/${slugs[item]}`)}`,
  }))
  return {
    script: [{
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: t('hub.meta.title'),
        description: t('hub.meta.description'),
        mainEntity: { '@type': 'ItemList', numberOfItems: itemList.length, itemListElement: itemList },
      }),
    }],
  }
})
</script>

<style scoped>
/* Motion is opt-in: nothing moves unless the visitor allows it. Reveal-on-scroll uses scroll-driven
   animations where supported; elsewhere the content simply stays visible. */
@media (prefers-reduced-motion: no-preference) {
  .card { transition: transform 0.2s ease, box-shadow 0.2s ease, ring-color 0.2s ease; }
  .card:hover { transform: translateY(-2px); box-shadow: 0 10px 25px -12px rgb(0 0 0 / 0.25); }
  .section-nav a { transition: background-color 0.2s ease, color 0.2s ease; }
}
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

/* Scroll-spy with native CSS: the nav links highlight the section in view. Needs scroll-target-group on the nav. */
.section-nav { scroll-target-group: auto; }
.section-nav a:target-current { background-color: rgb(209 250 229); color: rgb(4 120 87); }
:global(.dark) .section-nav a:target-current { background-color: rgb(6 78 59 / 0.5); color: rgb(167 243 208); }
</style>
