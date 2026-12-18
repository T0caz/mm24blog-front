<script setup lang="ts">
const route = useRoute()
const lingid = [
  { label: 'Avaleht', to: '/' },
  { label: 'Kassid', to: '/cats' },
  { label: 'Kassipojad', to: '/kittens' },
  { label: 'Nuustik', to: '/kittens/nuustik' },
  { label: 'Mango', to: '/kittens/mango' },
]

useHead({
  title: () => (lingid.find(link => link.to === route.path)?.label || 'Kass') + ' | Kassikiri',
  htmlAttrs: { lang: 'et' },
  link: [{ rel: 'icon', href: '/kass.svg' }],
})
</script>

<template>
  <UApp>
    <div class="leht">
      <header class="pais">
        <NuxtLink class="mark" to="/" aria-label="Kassikiri, avaleht">
          <img src="/kass.svg" alt="" width="43" height="43">
          Kassikiri
        </NuxtLink>
        <UNavigationMenu
          aria-label="Peamenüü"
          class="nav-ui"
          :items="lingid.map(link => ({ ...link, active: route.path === link.to }))"
          variant="pill"
          color="neutral"
          :ui="{ list: 'flex-wrap gap-1', link: 'text-[15px] px-3 py-2' }"
        />
      </header>
      <NuxtRouteAnnouncer />
      <main>
        <NuxtPage />
      </main>
      <footer class="jalus">
        <span>Karl Kundla · K-MM-24</span>
        <b>Nuxt UI</b>
      </footer>
    </div>
  </UApp>
</template>

<style>
.nav-ui { max-width: 100%; --ui-bg-elevated: #192d28; --ui-text-muted: #384b42 }
.nav-ui a { color: var(--tint); font-weight: 550; white-space: nowrap }
.nav-ui a::before { border-radius: 999px }
.nav-ui a:hover::before { background: #e8e4d7 }
.nav-ui a[aria-current="page"] { color: var(--paber) }
.nav-ui a[aria-current="page"]::before { background: var(--tint) }
@media (max-width: 740px) {
  .nav-ui { width: 100% }
  .nav-ui [data-slot="list"] { gap: 0 }
  .nav-ui a { padding-inline: min(1.6vw, 9px); font-size: clamp(12px, 3.5vw, 14px) }
}
</style>
