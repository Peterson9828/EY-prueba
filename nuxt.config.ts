// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      apiBase: process.env.API_URL,
    },
  },
  modules: [
    "@nuxt/eslint",
    "@nuxt/test-utils",
    "@nuxtjs/tailwindcss",
    "@pinia/nuxt",
    "@vueuse/nuxt",
    "@nuxt/test-utils/module",
  ],
  pinia: {
    storesDirs: ["./stores/**", "app/stores/**"],
  },
});
