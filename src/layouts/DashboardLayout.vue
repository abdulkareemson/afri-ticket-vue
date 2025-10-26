<template>
  <div class="min-h-screen flex flex-col bg-gray-50">
    <Navbar />

    <main
      class="flex-grow w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-6"
    >
      <router-view />
    </main>

    <Footer />
  </div>
</template>

<script setup>
import Navbar from "../components/Navbar.vue";
import Footer from "../components/Footer.vue";
</script>
