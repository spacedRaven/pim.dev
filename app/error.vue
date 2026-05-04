<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
    error: NuxtError
}>()

const route = useRoute()

const section = computed(() => {
    const path = route.path
    if (path.startsWith('/portfolio')) return 'portfolio'
    if (path.startsWith('/lazy-diner-plans')) return 'lazy-diner-plans'
    return 'default'
})

const homeLink = computed(() => {
    if (section.value === 'portfolio') return '/portfolio'
    if (section.value === 'lazy-diner-plans') return '/lazy-diner-plans'
    return '/'
})

const sectionLabel = computed(() => {
    if (section.value === 'portfolio') return 'Portfolio'
    if (section.value === 'lazy-diner-plans') return 'Lazy Diner Plans'
    return 'pim.dev'
})

const statusCode = computed(() => props.error?.statusCode ?? 500)
const message = computed(() => props.error?.message ?? 'Something went wrong')

const handleClear = () => clearError({ redirect: homeLink.value })
</script>

<template>
    <div
        class="flex min-h-screen items-center justify-center px-4"
        :class="{
            'bg-gray-50 text-gray-900': section === 'portfolio',
            'bg-slate-900 text-white': section === 'lazy-diner-plans',
            'bg-white text-gray-900': section === 'default',
        }"
    >
        <div class="text-center">
            <p class="text-6xl font-bold">{{ statusCode }}</p>

            <h1 class="mt-4 text-xl font-semibold">{{ message }}</h1>

            <p
                class="mt-2"
                :class="{
                    'text-gray-500': section !== 'lazy-diner-plans',
                    'text-slate-400': section === 'lazy-diner-plans',
                }"
            >
                This page doesn't exist in {{ sectionLabel }}.
            </p>

            <button
                class="mt-8 inline-block rounded-md px-6 py-2 text-sm font-medium transition-colors"
                :class="{
                    'bg-white text-slate-900 hover:bg-slate-200': section === 'lazy-diner-plans',
                    'bg-gray-900 text-white hover:bg-gray-700': section !== 'lazy-diner-plans',
                }"
                @click="handleClear"
            >
                Back to {{ sectionLabel }}
            </button>
        </div>
    </div>
</template>
