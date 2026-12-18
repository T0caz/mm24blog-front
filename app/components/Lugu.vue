<script setup lang="ts">
defineProps<{ nr: number, rubriik: string, pealkiri: string, edasi: string, link: string }>()
</script>

<template>
  <article class="lugu">
    <div class="tekst">
      <p class="rubriik">{{ rubriik }}</p>
      <h1>{{ pealkiri }}</h1>
      <p class="sisu"><slot /></p>
      <NuxtLink class="edasi" :to="link">
        {{ edasi }}
        <svg width="23" height="20" viewBox="0 0 23 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="M1 10h20M13 2l8 8-8 8"/>
        </svg>
      </NuxtLink>
    </div>
    <Kassipilt :leht="nr" class="pilt"/>
  </article>
</template>
