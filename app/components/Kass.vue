<script setup lang="ts">
defineProps<{ karv: string, triip: string, pilk: number }>()
</script>

<template>
  <g>
    <!-- Kassi pea, kõrvad ja rind -->
    <path :fill="karv" d="M-148 230Q-158 142-108 89Q-162 53-148-36L-145-138Q-144-154-131-145L-61-93Q0-111 61-93L131-145Q144-154 145-138L148-36Q162 53 108 89Q158 142 148 230Z"/>
    <path fill="#ec886e" d="M-130-120l48 35-49 21zM130-120L82-85l49 21z"/>
    <path :fill="triip" d="M-15-100Q0-102 15-100L0-46ZM-54-94l20-4 8 40ZM54-94l-20-4-8 40ZM-148 0l38 14-37 5ZM148 0l-38 14 37 5Z"/>
    <g v-for="k in [-1, 1]" :key="k">
      <g :transform="'translate(' + 61 * k + ' -7)'">
        <ellipse rx="39" ry="35" fill="#ffdf72" />
        <ellipse :cx="pilk" rx="12" ry="32" fill="#142023"/>
        <circle :cx="pilk + 6" cy="-13" r="4" fill="white"/>
      </g>
      <g :transform="'scale(' + k + ' 1)'" fill="none" stroke="#fff4d8" stroke-linecap="round" stroke-width="3">
        <path d="M46 41 181 20M52 54l136 8M44 67l125 39"/>
        <path d="M0 49q10 23 30 9"/>
      </g>
    </g>
    <path fill="#ff997e" d="M-15 33q15-5 30 0L0 51Z"/>
    <path fill="#fff1d2" d="M-70 230q6-116 32-132 38 19 76 0 26 16 32 132"/>
  </g>
</template>
