<script setup lang="ts">
useHead({
    title: 'Home',
    meta: [{ name: 'description', content: 'Personal hub for projects by Pim.' }],
})
</script>

<template>
    <div class="flex min-h-screen items-center justify-center">
        <div class="text-center">
            <h1 class="text-4xl font-bold">pim.dev</h1>
            <p class="mt-4 text-gray-600">
                <NuxtLink
                    to="/portfolio"
                    class="text-blue-600 underline"
                >
                    Portfolio
                </NuxtLink>
                -
                <NuxtLink
                    to="/lazy-diner-plans"
                    class="text-blue-600 underline"
                >
                    Lazy Diner Plans
                </NuxtLink>
            </p>
        </div>
    </div>
</template>
