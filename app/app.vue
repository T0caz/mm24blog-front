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
      <nav aria-label="Peamenüü" class="nav-element">
        <ElMenu mode="horizontal" :default-active="route.path" :ellipsis="false" router>
          <ElMenuItem v-for="link in lingid" :key="link.to" :index="link.to">
            <NuxtLink :to="link.to" @click.stop>{{ link.label }}</NuxtLink>
          </ElMenuItem>
        </ElMenu>
      </nav>
    </header>
    <NuxtRouteAnnouncer />
    <main>
      <NuxtPage />
    </main>
    <footer class="jalus">
      <span>Karl Kundla · K-MM-24</span>
      <b>Element Plus</b>
    </footer>
  </div>
</template>

<style>
.nav-element { max-width: 100% }
.nav-element .el-menu {
  --el-menu-bg-color: transparent;
  --el-menu-text-color: var(--tint);
  --el-menu-active-color: var(--kiri);
  --el-menu-hover-bg-color: #ede6d7;
  --el-menu-horizontal-height: 46px;
  border: none;
  flex-wrap: wrap;
  height: auto;
}
.nav-element .el-menu .el-menu-item { padding: 0; height: 46px }
.nav-element .el-menu-item a {
  font: 600 15px/44px "Helvetica Neue", Arial, sans-serif;
  padding: 0 clamp(9px, 1.2vw, 18px);
}
@media (max-width: 740px) {
  .nav-element .el-menu-item a { padding-inline: min(1.6vw, 9px); font-size: clamp(12px, 3.5vw, 14px) }
}
</style>
