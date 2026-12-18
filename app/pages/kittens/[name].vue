<script setup lang="ts">
const route = useRoute()
const nimi = computed(() => {
  const osa = String(route.params.name)
  return osa.charAt(0).toLocaleUpperCase('et') + osa.slice(1)
})
</script>

<template>
  <Lugu :nr="5" rubriik="Teine korrus" :pealkiri="nimi" edasi="Tagasi avalehele" link="/">
    {{ nimi }} valib magamiskohta päikese järgi. Hommikul leiab ta köögi aknalaualt,
    keskpäeval vaibalt ja õhtul täpselt sellelt raamatult, mida sa parajasti loed.
  </Lugu>
</template>
