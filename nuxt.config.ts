import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: { enabled: true },
    modules: ['@nuxt/eslint'],
    css: ['~/assets/css/main.css'],

    app: {
        head: {
            htmlAttrs: { lang: 'en' },
            charset: 'utf-8',
            viewport: 'width=device-width, initial-scale=1',
            titleTemplate: '%s | pim.dev',
            meta: [
                { name: 'description', content: 'Personal hub for projects by Pim.' },
                { property: 'og:site_name', content: 'pim.dev' },
                { property: 'og:type', content: 'website' },
                { name: 'theme-color', content: '#0f172a' },
            ],
        },
    },

    vite: {
        plugins: [tailwindcss()],
    },
})
