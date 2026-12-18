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
      <Menubar :model="lingid" aria-label="Peamenüü" class="nav-prime" breakpoint="850px">
        <template #item="{ item, props }">
          <NuxtLink v-slot="{ href, navigate }" :to="item.to" custom>
            <a v-bind="props.action" :href="href"
              :aria-current="route.path === item.to ? 'page' : undefined"
              @click="navigate">
              {{ item.label }}
            </a>
          </NuxtLink>
        </template>
      </Menubar>
    </header>
    <NuxtRouteAnnouncer />
    <main>
      <NuxtPage />
    </main>
    <footer class="jalus">
      <span>Karl Kundla · K-MM-24</span>
      <b>PrimeVue</b>
    </footer>
  </div>
</template>

<style>
.nav-prime.p-menubar { background: transparent; padding: 0; border: 0 }
.nav-prime .p-menubar-item-link {
  font-size: 15px;
  font-weight: 600;
  color: var(--tint);
  padding: 11px 15px;
  border-radius: 6px;
}
.nav-prime .p-menubar-item-link[aria-current="page"] { background: #b13d1c; color: white }
.nav-prime .p-menubar-button { color: var(--tint); width: 44px; height: 44px }
@media (max-width: 850px) {
  .nav-prime.p-menubar .p-menubar-root-list {
    right: 0;
    left: auto;
    margin-top: 8px;
    min-width: 205px;
    background: var(--paber);
    border: 1px solid var(--tint);
    padding: 8px;
  }
}
</style>
