<template>
  <div class="min-h-screen flex flex-col">
    <!-- Main Content -->
    <main class="flex-grow w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
      <router-view />
    </main>

    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup>
import Footer from "../components/Footer.vue";
</script>
