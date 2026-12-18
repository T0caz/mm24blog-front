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
  <div class="leht">
    <header class="pais">
      <NuxtLink class="mark" to="/" aria-label="Kassikiri, avaleht">
        <img src="/kass.svg" alt="" width="43" height="43">
        Kassikiri
      </NuxtLink>
      <nav class="tavalingid" aria-label="Peamenüü">
        <NuxtLink v-for="link in lingid" :key="link.to" :to="link.to">
          {{ link.label }}
        </NuxtLink>
      </nav>
    </header>
    <NuxtRouteAnnouncer />
    <main>
      <NuxtPage />
    </main>
    <footer class="jalus">
      <span>Karl Kundla · K-MM-24</span>
      <b>Nuxt</b>
    </footer>
  </div>
</template>

<style>
.tavalingid { display: flex; flex-wrap: wrap; gap: 8px 18px; font-size: 15px; font-weight: 600 }
.tavalingid a { padding-block: 7px }
.tavalingid a:hover, .tavalingid a[aria-current="page"] { color: var(--kiri); text-decoration: underline; text-underline-offset: 6px }
</style>
