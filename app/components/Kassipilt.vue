<script setup lang="ts">
defineProps<{ leht: number }>()
const must = { karv: '#192d28', triip: '#375449', pilk: -8 }
const punane = { karv: '#bc4524', triip: '#772c20', pilk: 8 }
const hall = { karv: '#415875', triip: '#24384c', pilk: 0 }
const taevas = ['#ea7250', '#99b9ba', '#ecc060', '#527b82', '#84a590']
</script>

<template>
  <svg viewBox="0 0 520 520" aria-hidden="true">
    <rect width="520" height="520" :fill="taevas[leht - 1]"/>
    <circle :cx="leht % 2 ? 368 : 146" cy="138" r="92" fill="#ffdf86"/>
    <path d="M0 380V192l39-29 40 29v23l46-32 58 47v159m150 0V266l79-51v-62h31v43l34-21 43 27v207" fill="#183031" opacity=".19"/>
    <g fill="#fff2c9">
      <path v-for="p in ['76 86', '189 48', '458 276']" :key="p" :transform="'translate('+p+')'" d="M0-15Q0 0 12 0Q0 0 0 15Q0 0-12 0Q0 0 0-15"/>
    </g>
    <g v-if="leht === 2">
      <Kass v-bind="punane" transform="translate(152 271) scale(.93) rotate(-8)"/>
      <Kass v-bind="must" transform="translate(374 327) scale(.83) rotate(6)"/>
    </g>
    <g v-else-if="leht === 3">
      <Kass v-bind="hall" transform="translate(260 264) scale(.87)"/>
      <Kass v-bind="punane" transform="translate(117 365) scale(.68) rotate(-6)"/>
      <Kass v-bind="must" transform="translate(403 365) scale(.68) rotate(6)"/>
    </g>
    <Kass v-else v-bind="leht === 5 ? punane : must" :transform="leht === 4 ? 'translate(260 306) rotate(9) scale(1.19)' : 'translate(257 299) rotate(-6) scale(1.22)'"/>
    <path fill="#192d28" d="M0 442h520v78H0z"/>
    <g v-for="x in [147,373]" :key="x" :transform="'translate('+x+' 442)'">
      <path fill="#fff1d2" d="M-45 0q1-34 45-34T45 0v7q0 17-28 14h-34Q-45 24-45 7Z"/>
      <path stroke="#b48b6a" stroke-linecap="round" stroke-width="3" d="M-15 20V4m30 16V4"/>
    </g>
  </svg>
</template>
