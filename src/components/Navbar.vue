<template>
  <nav class="bg-white shadow-md px-6 py-4 flex justify-between items-center">
    <!-- Logo -->
    <div
      class="flex items-center gap-2 cursor-pointer"
      @click="goDashboard"
    >
      <img :src="logo" alt="AfriTicket Logo" class="h-12 w-auto" />
    </div>

    <!-- Desktop Links -->
    <div class="hidden md:flex items-center gap-6">
      <RouterLink
        to="/dashboard"
        class="text-gray-700 hover:text-blue-600 transition"
      >
        Dashboard
      </RouterLink>
      <RouterLink
        to="/tickets"
        class="text-gray-700 hover:text-blue-600 transition"
      >
        Tickets
      </RouterLink>
      <span class="text-gray-500">Hello, {{ user?.name }}</span>
      <button
        @click="handleLogout"
        class="px-4 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
      >
        Logout
      </button>
    </div>

    <!-- Mobile Menu -->
    <div class="md:hidden relative">
      <button
        @click="toggleMenu"
        class="text-gray-700 focus:outline-none text-2xl"
      >
        ☰
      </button>

      <div
        v-if="menuOpen"
        class="absolute right-0 mt-2 w-56 bg-white shadow-lg rounded-md flex flex-col p-2 z-50"
      >
        <RouterLink
          to="/dashboard"
          class="py-2 px-3 hover:bg-gray-100 rounded"
          @click="closeMenu"
        >
          Dashboard
        </RouterLink>
        <RouterLink
          to="/tickets"
          class="py-2 px-3 hover:bg-gray-100 rounded"
          @click="closeMenu"
        >
          Tickets
        </RouterLink>
        <span class="py-2 px-3 text-gray-500">Hello, {{ user?.name }}</span>
        <button
          @click="handleLogout"
          class="py-2 px-3 mt-1 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";
import logo from "../assets/logo.png";

const router = useRouter();
const authStore = useAuthStore();
const user = authStore.user;

const menuOpen = ref(false);

function toggleMenu() {
  menuOpen.value = !menuOpen.value;
}

function closeMenu() {
  menuOpen.value = false;
}

function goDashboard() {
  router.push("/dashboard");
}

function handleLogout() {
  authStore.logout();
  router.push("/login");
  closeMenu();
}
</script>
