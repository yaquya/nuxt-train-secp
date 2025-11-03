import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  vite: {
    plugins: [tailwindcss()],
  },
  css: ["./assets/styles/globals.css"],
  components: [
    {
      path: "~/widgets",
      extensions: ["*.vue"],
      pathPrefix: false,
      pattern: "**/*.vue", // добавьте эту строку
    },
    {
      path: "~/features",
      extensions: ["*.vue"],
      pathPrefix: false,
      pattern: "**/*.vue",
    },
    {
      path: "~/entities",
      extensions: ["*.vue"],
      pathPrefix: false,
      pattern: "**/*.vue",
    },
    {
      path: "~/shared",
      extensions: ["*.vue"],
      pathPrefix: false,
      pattern: "**/*.vue",
    },
  ],
  modules: [
    "@nuxt/eslint",
    "@nuxt/image",
    "@nuxt/ui",
    "@nuxt/test-utils",
    "@nuxt/scripts",
  ],
});
