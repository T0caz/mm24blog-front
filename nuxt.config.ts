import Aura from '@primeuix/themes/aura'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  telemetry: false,
  modules: ['@primevue/nuxt-module'],
  primevue: {
    options: {
      theme: { preset: Aura, options: { darkModeSelector: false } },
      locale: { aria: { navigation: 'Peamenüü' } },
    },
  },
  css: ['~/assets/css/kassikiri.css'],
})
