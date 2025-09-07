<script setup lang="ts">
//header needed to brings in fontawesome icons
//https://nuxt.com/docs/4.x/api/composables/use-head
import { useHead } from '#imports';

useHead({
  script: [
    { src: 'https://kit.fontawesome.com/fa8b81c433.js', crossorigin: 'anonymous' },
  ],
  title: "Portfolio using Vue, Bootstrap, SCSS, Nuxt"
});
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>