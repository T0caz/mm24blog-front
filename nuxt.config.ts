export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  telemetry: false,
  modules: ['@nuxt/ui'],
  ui: { fonts: false, colorMode: false },
  css: ['~/assets/css/ui.css', '~/assets/css/kassikiri.css'],
})
