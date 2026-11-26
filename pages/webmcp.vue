<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
    <!-- Hero -->
    <section class="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-sky-50 dark:from-gray-900 dark:via-gray-900 dark:to-slate-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p class="inline-flex flex-wrap gap-2 mb-5 text-xs font-medium">
            <span class="rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200 px-3 py-1">{{ $t('webmcp.badges.webmcp') }}</span>
            <span class="rounded-full bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-200 px-3 py-1">{{ $t('webmcp.badges.mcp') }}</span>
            <span class="rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200 px-3 py-1">{{ $t('webmcp.badges.rest') }}</span>
            <span class="rounded-full bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-200 px-3 py-1">{{ $t('webmcp.badges.n8n') }}</span>
          </p>
          <h1 class="text-4xl sm:text-5xl font-bold tracking-tight text-balance">
            {{ $t('webmcp.hero.title_1') }} <span class="text-emerald-600 dark:text-emerald-400">{{ $t('webmcp.hero.title_2') }}</span>
          </h1>
          <p class="mt-5 text-lg text-gray-600 dark:text-gray-300 max-w-2xl">{{ $t('webmcp.hero.lead') }}</p>
          <div class="mt-8 flex flex-col sm:flex-row gap-3">
            <a href="#tools" class="inline-flex justify-center items-center rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 font-semibold">{{ $t('webmcp.hero.cta_tools') }}</a>
            <a href="#connect" class="inline-flex justify-center items-center rounded-xl border border-gray-300 dark:border-gray-700 px-5 py-3 font-semibold hover:bg-white dark:hover:bg-gray-800">{{ $t('webmcp.hero.cta_connect') }}</a>
          </div>
          <dl class="mt-10 grid grid-cols-3 gap-4 max-w-md">
            <div>
              <dt class="text-xs text-gray-500 dark:text-gray-400">{{ $t('webmcp.hero.stat_tools') }}</dt>
              <dd class="text-2xl font-bold">100+</dd>
            </div>
            <div>
              <dt class="text-xs text-gray-500 dark:text-gray-400">{{ $t('webmcp.hero.stat_api') }}</dt>
              <dd class="text-2xl font-bold">244</dd>
            </div>
            <div>
              <dt class="text-xs text-gray-500 dark:text-gray-400">{{ $t('webmcp.hero.stat_rate') }}</dt>
              <dd class="text-2xl font-bold">100/min</dd>
            </div>
          </dl>
        </div>

        <!-- Flow card -->
        <div class="rounded-3xl bg-white dark:bg-gray-800 shadow-xl ring-1 ring-black/5 p-6" :aria-label="$t('webmcp.flow.aria')">
          <p class="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-4">{{ $t('webmcp.flow.title') }}</p>
          <ol class="space-y-3">
            <li v-for="(n, i) in 4" :key="n" class="flex items-start gap-3 flow-step" :style="{ animationDelay: `${i * 0.25}s` }">
              <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white text-sm font-bold">{{ n }}</span>
              <div>
                <p class="font-semibold">{{ $t(`webmcp.flow.step${n}_title`) }}</p>
                <p class="text-sm text-gray-600 dark:text-gray-300">{{ $t(`webmcp.flow.step${n}_text`) }}</p>
              </div>
            </li>
          </ol>
          <p class="mt-5 rounded-xl bg-gray-100 dark:bg-gray-900 p-3 text-sm font-mono text-gray-700 dark:text-gray-300 overflow-x-auto">{{ $t('webmcp.flow.example') }}</p>
        </div>
      </div>
    </section>

    <!-- Methods -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <h2 class="text-3xl font-bold tracking-tight">{{ $t('webmcp.methods.title') }}</h2>
      <p class="mt-3 text-gray-600 dark:text-gray-300 max-w-3xl">{{ $t('webmcp.methods.lead') }}</p>
      <div class="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <article v-for="m in ['mcp', 'rest', 'webmcp', 'n8n']" :key="m" class="reveal rounded-2xl bg-white dark:bg-gray-800 p-6 ring-1 ring-gray-200 dark:ring-gray-700 hover:-translate-y-0.5 hover:shadow-lg transition">
          <h3 class="text-lg font-semibold">{{ $t(`webmcp.methods.${m}.name`) }}</h3>
          <p class="mt-1 text-sm text-emerald-700 dark:text-emerald-300">{{ $t(`webmcp.methods.${m}.for`) }}</p>
          <p class="mt-3 text-sm text-gray-600 dark:text-gray-300">{{ $t(`webmcp.methods.${m}.text`) }}</p>
          <p class="mt-4 text-xs text-gray-500 dark:text-gray-400">{{ $t(`webmcp.methods.${m}.note`) }}</p>
        </article>
      </div>
    </section>

    <!-- Tool explorer -->
    <section id="tools" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 scroll-mt-20">
      <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
        <div>
          <h2 class="text-3xl font-bold tracking-tight">{{ $t('webmcp.tools.title') }}</h2>
          <p class="mt-3 text-gray-600 dark:text-gray-300 max-w-2xl">{{ $t('webmcp.tools.lead') }}</p>
        </div>
        <div class="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <label class="sr-only" for="tool-search">{{ $t('webmcp.tools.search_label') }}</label>
          <input id="tool-search" v-model="query" type="search" :placeholder="$t('webmcp.tools.search_placeholder')"
            class="w-full sm:w-72 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
        </div>
      </div>

      <div role="tablist" :aria-label="$t('webmcp.tools.filter_label')" class="mt-6 flex flex-wrap gap-2">
        <button v-for="f in filters" :key="f.key" role="tab" :aria-selected="activeFilter === f.key"
          class="rounded-full px-4 py-1.5 text-sm font-medium border transition"
          :class="activeFilter === f.key
            ? 'bg-emerald-600 border-emerald-600 text-white'
            : 'border-gray-300 dark:border-gray-700 hover:bg-white dark:hover:bg-gray-800'"
          @click="activeFilter = f.key">
          {{ $t(`webmcp.tools.filter_${f.key}`) }} <span class="opacity-70">({{ countFor(f.key) }})</span>
        </button>
      </div>

      <div class="mt-8 grid gap-6 lg:grid-cols-5">
        <ul class="lg:col-span-3 grid gap-3 sm:grid-cols-2 content-start">
          <li v-for="tool in filteredTools" :key="tool.name">
            <button class="w-full text-left rounded-2xl bg-white dark:bg-gray-800 p-4 ring-1 ring-gray-200 dark:ring-gray-700 hover:ring-emerald-500 transition"
              :class="{ 'ring-2 ring-emerald-600': selected?.name === tool.name }"
              :aria-pressed="selected?.name === tool.name"
              @click="selected = tool">
              <div class="flex items-center justify-between gap-2">
                <code class="text-sm font-semibold break-all">{{ tool.name }}</code>
                <span class="shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold" :class="kindClass[tool.kind]">{{ $t(`webmcp.tools.kind_${tool.kind}`) }}</span>
              </div>
              <p class="mt-2 text-sm text-gray-600 dark:text-gray-300">{{ $t(`webmcp.purposes.${tool.key}`) }}</p>
            </button>
          </li>
          <li v-if="!filteredTools.length" class="sm:col-span-2 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-6 text-sm text-gray-600 dark:text-gray-300">
            {{ $t('webmcp.tools.no_match') }} "{{ query }}". <button class="underline" @click="query = ''; activeFilter = 'all'">{{ $t('webmcp.tools.reset') }}</button>, {{ $t('webmcp.tools.or') }} <NuxtLink :to="localePath('/contact')" class="underline">{{ $t('webmcp.tools.request_tool') }}</NuxtLink>.
          </li>
        </ul>

        <aside class="lg:col-span-2 lg:sticky lg:top-24 self-start rounded-2xl bg-white dark:bg-gray-800 ring-1 ring-gray-200 dark:ring-gray-700 p-6" aria-live="polite">
          <template v-if="selected">
            <p class="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">{{ $t(`webmcp.tools.kind_${selected.kind}`) }}</p>
            <h3 class="mt-1 text-xl font-bold break-all"><code>{{ selected.name }}</code></h3>
            <p class="mt-3 text-gray-600 dark:text-gray-300">{{ $t(`webmcp.purposes.${selected.key}`) }}</p>
            <p class="mt-4 text-sm font-semibold">{{ $t('webmcp.tools.input_example') }}</p>
            <pre class="mt-2 rounded-xl bg-gray-950 text-gray-100 text-xs p-4 overflow-x-auto"><code>{{ JSON.stringify(selected.input, null, 2) }}</code></pre>
            <p class="mt-4 text-sm font-semibold">{{ $t('webmcp.tools.output_example') }}</p>
            <pre class="mt-2 rounded-xl bg-gray-950 text-gray-100 text-xs p-4 overflow-x-auto"><code>{{ JSON.stringify(selected.output, null, 2) }}</code></pre>
            <p v-if="selected.kind === 'write'" class="mt-4 rounded-xl bg-amber-50 dark:bg-amber-900/30 text-amber-900 dark:text-amber-200 text-sm p-3">
              {{ $t('webmcp.tools.write_warning') }}
            </p>
            <p v-if="selected.kind === 'dashboard'" class="mt-4 rounded-xl bg-violet-50 dark:bg-violet-900/30 text-violet-900 dark:text-violet-200 text-sm p-3">
              {{ $t('webmcp.tools.dashboard_note') }}
            </p>
          </template>
          <template v-else>
            <p class="font-semibold">{{ $t('webmcp.tools.select_title') }}</p>
            <p class="mt-2 text-sm text-gray-600 dark:text-gray-300">{{ $t('webmcp.tools.select_hint') }}</p>
          </template>
        </aside>
      </div>
    </section>

    <!-- Simulator -->
    <section class="bg-white dark:bg-gray-950/40 border-y border-gray-200 dark:border-gray-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 class="text-3xl font-bold tracking-tight">{{ $t('webmcp.sim.title') }}</h2>
          <p class="mt-3 text-gray-600 dark:text-gray-300">{{ $t('webmcp.sim.lead') }}</p>
          <div class="mt-6 flex flex-wrap gap-2">
            <button v-for="(s, i) in scenarioKeys" :key="s" class="rounded-full border px-3 py-1.5 text-sm transition"
              :class="scenarioIndex === i ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'"
              @click="pickScenario(i)">
              {{ $t(`webmcp.sim.${s}.label`) }}
            </button>
          </div>
        </div>
        <div class="rounded-2xl bg-gray-50 dark:bg-gray-900 ring-1 ring-gray-200 dark:ring-gray-700 p-5 min-h-[18rem]" aria-live="polite">
          <p class="text-sm font-semibold mb-4">"{{ $t(`webmcp.sim.${scenarioKey}.question`) }}"</p>
          <ol class="space-y-3">
            <li v-for="i in 3" :key="i"
              class="rounded-xl bg-white dark:bg-gray-800 p-3 text-sm transition-opacity duration-500"
              :class="i <= visibleSteps ? 'opacity-100' : 'opacity-0'">
              <span class="font-semibold">{{ $t(`webmcp.sim.${scenarioKey}.step${i}_who`) }}:</span>
              <span class="font-mono text-xs break-words">{{ $t(`webmcp.sim.${scenarioKey}.step${i}`) }}</span>
            </li>
          </ol>
          <button class="mt-4 text-sm underline" @click="replay">{{ $t('webmcp.sim.replay') }}</button>
        </div>
      </div>
    </section>

    <!-- Connect -->
    <section id="connect" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 scroll-mt-20">
      <h2 class="text-3xl font-bold tracking-tight">{{ $t('webmcp.connect.title') }}</h2>
      <p class="mt-3 text-gray-600 dark:text-gray-300 max-w-3xl">{{ $t('webmcp.connect.lead') }}</p>

      <div role="tablist" :aria-label="$t('webmcp.connect.method')" class="mt-6 flex flex-wrap gap-2">
        <button v-for="c in connectKeys" :key="c" role="tab" :aria-selected="connectTab === c"
          class="rounded-full px-4 py-1.5 text-sm font-medium border transition"
          :class="connectTab === c ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-transparent' : 'border-gray-300 dark:border-gray-700'"
          @click="connectTab = c">
          {{ $t(`webmcp.connect.${c}`) }}
        </button>
      </div>

      <div class="mt-4 rounded-2xl bg-gray-950 text-gray-100 p-5 relative">
        <button class="absolute right-3 top-3 rounded-lg bg-white/10 hover:bg-white/20 px-2.5 py-1 text-xs" @click="copySnippet">
          {{ copied ? $t('webmcp.connect.copied') : $t('webmcp.connect.copy') }}
        </button>
        <pre class="text-xs sm:text-sm overflow-x-auto pt-6"><code>{{ snippets[connectTab].code }}</code></pre>
      </div>
      <p class="mt-3 text-sm text-gray-600 dark:text-gray-300">{{ $t(`webmcp.connect.note_${connectTab}`) }}</p>
      <p class="mt-6 text-sm">
        {{ $t('webmcp.connect.steps') }}
        <NuxtLink :to="localePath('/blog/little-hotelier-mcp-claude-code-cursor-vscode')" class="underline">{{ $t('webmcp.connect.link_mcp') }}</NuxtLink>,
        <NuxtLink :to="localePath('/blog/hotel-api-authentication-api-keys')" class="underline">{{ $t('webmcp.connect.link_keys') }}</NuxtLink>,
        <NuxtLink :to="localePath('/blog/n8n-little-hotelier-api-mcp-connect')" class="underline">{{ $t('webmcp.connect.link_n8n') }}</NuxtLink>.
      </p>
    </section>

    <!-- WebMCP for your site -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div class="grid gap-10 lg:grid-cols-2 lg:items-start">
        <div>
          <h2 class="text-3xl font-bold tracking-tight">{{ $t('webmcp.webmcp_section.title') }}</h2>
          <p class="mt-3 text-gray-600 dark:text-gray-300">{{ $t('webmcp.webmcp_section.p1') }}</p>
          <ul class="mt-6 space-y-3 text-sm">
            <li class="flex gap-2"><span class="text-emerald-600">&#10003;</span> {{ $t('webmcp.webmcp_section.b1') }}</li>
            <li class="flex gap-2"><span class="text-emerald-600">&#10003;</span> {{ $t('webmcp.webmcp_section.b2') }}</li>
            <li class="flex gap-2"><span class="text-emerald-600">&#10003;</span> {{ $t('webmcp.webmcp_section.b3') }}</li>
            <li class="flex gap-2"><span class="text-red-600">&#10007;</span> {{ $t('webmcp.webmcp_section.b4') }}</li>
          </ul>
          <p class="mt-6 text-sm">
            {{ $t('webmcp.webmcp_section.guide') }}
            <NuxtLink :to="localePath('/blog/webmcp-explained-ai-agents-websites')" class="underline">{{ $t('webmcp.webmcp_section.guide_link1') }}</NuxtLink> ·
            <NuxtLink :to="localePath('/blog/webmcp-vs-mcp-vs-rest-api-which-to-use')" class="underline">{{ $t('webmcp.webmcp_section.guide_link2') }}</NuxtLink>
          </p>
        </div>
        <pre class="rounded-2xl bg-gray-950 text-gray-100 p-5 text-xs sm:text-sm overflow-x-auto"><code>{{ webmcpSnippet }}</code></pre>
      </div>
    </section>

    <!-- Capabilities / requests -->
    <section class="bg-white dark:bg-gray-950/40 border-y border-gray-200 dark:border-gray-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 class="text-3xl font-bold tracking-tight">{{ $t('webmcp.capabilities.title') }}</h2>
        <div class="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <div v-for="g in ['g1', 'g2', 'g3', 'g4']" :key="g" class="reveal rounded-2xl bg-gray-50 dark:bg-gray-900 p-6 ring-1 ring-gray-200 dark:ring-gray-700">
            <h3 class="font-semibold text-lg">{{ $t(`webmcp.capabilities.${g}.title`) }}</h3>
            <ul class="mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-300 list-disc pl-5">
              <li v-for="i in 4" :key="i">{{ $t(`webmcp.capabilities.${g}.items.${i - 1}`) }}</li>
            </ul>
          </div>
        </div>

        <h3 class="mt-14 text-2xl font-bold tracking-tight">{{ $t('webmcp.requests.title') }}</h3>
        <p class="mt-2 text-gray-600 dark:text-gray-300 max-w-3xl">{{ $t('webmcp.requests.lead') }}</p>
        <div class="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <NuxtLink v-for="r in requestItems" :key="r.key" :to="localePath(`/contact?topic=${r.topic}`)"
            class="group rounded-2xl bg-white dark:bg-gray-800 p-5 ring-1 ring-gray-200 dark:ring-gray-700 hover:ring-emerald-500 transition">
            <p class="font-semibold group-hover:text-emerald-700 dark:group-hover:text-emerald-300">{{ $t(`webmcp.requests.${r.key}.title`) }} &rarr;</p>
            <p class="mt-2 text-sm text-gray-600 dark:text-gray-300">{{ $t(`webmcp.requests.${r.key}.text`) }}</p>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <h2 class="text-3xl font-bold tracking-tight">{{ $t('webmcp.faq.title') }}</h2>
      <div class="mt-8 divide-y divide-gray-200 dark:divide-gray-800 rounded-2xl bg-white dark:bg-gray-800 ring-1 ring-gray-200 dark:ring-gray-700">
        <details v-for="i in 5" :key="i" class="group p-5">
          <summary class="cursor-pointer font-semibold list-none flex justify-between gap-4">
            {{ $t(`webmcp.faq.items.${i - 1}.q`) }} <span class="text-emerald-600 group-open:rotate-45 transition">+</span>
          </summary>
          <p class="mt-3 text-sm text-gray-600 dark:text-gray-300">{{ $t(`webmcp.faq.items.${i - 1}.a`) }}</p>
        </details>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      <div class="rounded-3xl bg-emerald-600 text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <h2 class="text-3xl font-bold tracking-tight">{{ $t('webmcp.cta.title') }}</h2>
          <p class="mt-2 text-emerald-50 max-w-2xl">{{ $t('webmcp.cta.text') }}</p>
        </div>
        <div class="flex flex-wrap gap-3">
          <NuxtLink :to="localePath('/contact')" class="rounded-xl bg-white text-emerald-700 px-5 py-3 font-semibold">{{ $t('webmcp.cta.talk') }}</NuxtLink>
          <NuxtLink :to="localePath('/blog')" class="rounded-xl border border-white/60 px-5 py-3 font-semibold">{{ $t('webmcp.cta.guides') }}</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'

const { t } = useI18n()
const localePath = useLocalePath()

const { setSEO, setBreadcrumbs } = useSEO()

setSEO('webmcp', {
  title: t('webmcp.meta.title'),
  description: t('webmcp.meta.description'),
  ogTitle: t('webmcp.meta.ogTitle'),
  ogDescription: t('webmcp.meta.ogDescription'),
  ogType: 'website',
})
setBreadcrumbs([
  { name: t('nav.home'), url: '/' },
  { name: t('webmcp.hero.title_1'), url: '/webmcp' },
])

type Kind = 'read' | 'write' | 'dashboard'
interface ToolItem { name: string; key: string; kind: Kind; input: Record<string, unknown>; output: Record<string, unknown> }

// Tool names, kinds and example payloads stay in English: they are identifiers and JSON.
const tools: ToolItem[] = [
  { name: 'list_arrivals', key: 'list_arrivals', kind: 'read', input: { startDate: '2027-03-03', endDate: '2027-03-04' }, output: { count: 2, arrivals: [{ guest: 'Example Guest A', room: 'Double', paid: false }, { guest: 'Example Guest B', room: 'Twin', paid: true }] } },
  { name: 'check_availability', key: 'check_availability', kind: 'read', input: { checkIn: '2027-03-03', checkOut: '2027-03-07', guests: 2 }, output: { nights: 4, roomTypes: [{ name: 'Double', free: true, from: 95 }, { name: 'Suite', free: false }] } },
  { name: 'list_room_types', key: 'list_room_types', kind: 'read', input: { startDate: '2027-03-01' }, output: { roomTypes: [{ id: 'rt-1', name: 'Double' }, { id: 'rt-2', name: 'Twin' }] } },
  { name: 'get_cancellation_policy', key: 'get_cancellation_policy', kind: 'read', input: { reservation: 'example-123' }, output: { freeCancellationUntil: '2027-02-27', penalty: 'first night' } },
  { name: 'list_hotel_mail_messages', key: 'list_hotel_mail_messages', kind: 'read', input: { limit: 10 }, output: { items: [{ subject: 'Invoice 2026-118', outcome: 'imported' }], nextCursor: null } },
  { name: 'list_hotel_mail_addresses', key: 'list_hotel_mail_addresses', kind: 'read', input: {}, output: { configured: true, address: 'example@in.example.tools' } },
  { name: 'list_expedia_payment_requests', key: 'list_expedia_payment_requests', kind: 'read', input: { status: 'open' }, output: { items: [{ reservation: 'example-123', amount: 180, state: 'open' }] } },
  { name: 'propose_reservation_changes', key: 'propose_reservation_changes', kind: 'read', input: { reservation: 'example-123', checkOut: '2027-03-09' }, output: { before: { checkOut: '2027-03-07' }, after: { checkOut: '2027-03-09' }, applied: false } },
  { name: 'apply_reservation_changes', key: 'apply_reservation_changes', kind: 'write', input: { proposalId: 'p-1', confirmed: true }, output: { applied: true, reservation: 'example-123' } },
  { name: 'apply_price_recommendations', key: 'apply_price_recommendations', kind: 'write', input: { window: { startDate: '2027-03-03', endDate: '2027-03-07' } }, output: { applied: 5, skipped: 0 } },
  { name: 'set_channel_stop_sell', key: 'set_channel_stop_sell', kind: 'write', input: { channel: 'booking', startDate: '2027-03-10', endDate: '2027-03-11', stop: true }, output: { channel: 'booking', stopped: true } },
  { name: 'create_payment_link', key: 'create_payment_link', kind: 'write', input: { reservation: 'example-123', amount: 90 }, output: { url: 'https://example.invalid/pay/abc', created: true } },
  { name: 'request_expedia_payments', key: 'request_expedia_payments', kind: 'write', input: { reservation: 'example-123' }, output: { requested: true } },
  { name: 'rotate_hotel_mail_address', key: 'rotate_hotel_mail_address', kind: 'write', input: {}, output: { rotated: true } },
  { name: 'send invoice to guest', key: 'send_invoice', kind: 'dashboard', input: {}, output: {} },
  { name: 'refunds', key: 'refunds', kind: 'dashboard', input: {}, output: {} },
  { name: 'file INE survey', key: 'ine_survey', kind: 'dashboard', input: {}, output: {} },
  { name: 'team invitations', key: 'team_invites', kind: 'dashboard', input: {}, output: {} },
  { name: 'email guest links', key: 'guest_links', kind: 'dashboard', input: {}, output: {} },
  { name: 'answer Booking.com questions', key: 'booking_qa', kind: 'dashboard', input: {}, output: {} },
  { name: 'waitlist check', key: 'waitlist', kind: 'dashboard', input: {}, output: {} },
]

const kindClass: Record<Kind, string> = {
  read: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200',
  write: 'bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200',
  dashboard: 'bg-violet-100 text-violet-900 dark:bg-violet-900/50 dark:text-violet-200',
}
const filters = [
  { key: 'all' },
  { key: 'read' },
  { key: 'write' },
  { key: 'dashboard' },
] as const
type FilterKey = typeof filters[number]['key']

const query = ref('')
const activeFilter = ref<FilterKey>('all')
const selected = ref<ToolItem | null>(null)

const countFor = (key: FilterKey) => (key === 'all' ? tools.length : tools.filter(tl => tl.kind === key).length)
const filteredTools = computed(() => {
  const q = query.value.trim().toLowerCase()
  return tools.filter(tl =>
    (activeFilter.value === 'all' || tl.kind === activeFilter.value) &&
    (!q || tl.name.toLowerCase().includes(q) || t(`webmcp.purposes.${tl.key}`).toLowerCase().includes(q)))
})

const scenarioKeys = ['s1', 's2', 's3'] as const
const scenarioIndex = ref(0)
const scenarioKey = computed(() => scenarioKeys[scenarioIndex.value] ?? 's1')
const visibleSteps = ref(0)
let timers: ReturnType<typeof setTimeout>[] = []
const clearTimers = () => { timers.forEach(clearTimeout); timers = [] }
const replay = () => {
  clearTimers()
  visibleSteps.value = 0
  for (let i = 0; i < 3; i++) timers.push(setTimeout(() => { visibleSteps.value = i + 1 }, 500 + i * 700))
}
const pickScenario = (i: number) => { scenarioIndex.value = i; replay() }
onMounted(replay)
onBeforeUnmount(clearTimers)

const connectKeys = ['claude', 'rest', 'n8n', 'webmcp'] as const
type ConnectKey = typeof connectKeys[number]
const connectTab = ref<ConnectKey>('claude')
const copied = ref(false)

// Code snippets are technical and stay in English.
const webmcpSnippet = `(async () => {
  const api = document.modelContext ?? navigator.modelContext;
  if (!api) return; // no WebMCP in this browser: keep the normal booking form
  const controller = new AbortController();
  await api.registerTool({
    name: "check_availability",
    description: "Check free room types for a date range.",
    inputSchema: { type: "object", required: ["checkIn", "checkOut"],
      properties: { checkIn: { type: "string", format: "date" },
                    checkOut: { type: "string", format: "date" } } },
    annotations: { readOnlyHint: true },
    execute: async ({ checkIn, checkOut }) =>
      JSON.stringify(await (await fetch(\`/api/availability?checkIn=\${checkIn}&checkOut=\${checkOut}\`)).json()),
  }, { signal: controller.signal });
})();`

const snippets: Record<ConnectKey, { code: string }> = {
  claude: { code: `claude mcp add --transport http hotelier-tools https://dashboard.hotelier.tools/api/mcp \\\n  --header "Authorization: Bearer $HT_API_KEY"` },
  rest: { code: `curl -s "https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-03-03&endDate=2027-03-04&status=confirmed" \\\n  -H "Authorization: Bearer $HT_API_KEY"` },
  n8n: { code: `Credential: Header Auth\n  Name:  Authorization\n  Value: Bearer htk_YOUR_KEY\n\nHTTP Request node\n  GET https://dashboard.hotelier.tools/api/v1/account/context` },
  webmcp: { code: webmcpSnippet },
}

const copySnippet = async () => {
  try {
    await navigator.clipboard.writeText(snippets[connectTab.value].code)
    copied.value = true
    setTimeout(() => (copied.value = false), 1500)
  } catch { copied.value = false }
}

const requestItems = [
  { key: 'r1', topic: 'new-tool' },
  { key: 'r2', topic: 'write-review' },
  { key: 'r3', topic: 'n8n-workflow' },
  { key: 'r4', topic: 'wrong-result' },
]

// FAQ JSON-LD follows the active locale.
useHead(() => ({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [0, 1, 2, 3, 4].map(i => ({
        '@type': 'Question',
        name: t(`webmcp.faq.items.${i}.q`),
        acceptedAnswer: { '@type': 'Answer', text: t(`webmcp.faq.items.${i}.a`) },
      })),
    }),
  }],
}))
</script>

<style scoped>
.flow-step { opacity: 1; }
@media (prefers-reduced-motion: no-preference) {
  .flow-step { animation: flow-in 0.6s ease both; }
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
@keyframes flow-in { from { opacity: 0; transform: translateX(-8px); } to { opacity: 1; transform: none; } }
</style>
