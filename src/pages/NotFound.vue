<template>
  <div
    class="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-gray-800 px-6"
  >
    <h1 class="text-7xl font-extrabold text-blue-700 mb-4">404</h1>
    <h2 class="text-2xl font-semibold mb-2">Page Not Found</h2>
    <p class="text-gray-600 text-center max-w-md mb-6">
      Oops! The page you're looking for doesn't exist or has been moved.
    </p>

    <div class="flex gap-3">
      <button
        @click="$router.back()"
        class="px-5 py-2 rounded-md bg-gray-300 hover:bg-gray-400 transition"
      >
        Go Back
      </button>
      <button
        @click="$router.push('/')"
        class="px-5 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
      >
        Go Home
      </button>
    </div>
  </div>
</template>

<script setup>
// No script logic needed — router is accessed directly via $router
</script>

<style scoped>
/* No additional styling needed; Tailwind covers everything */
</style>
