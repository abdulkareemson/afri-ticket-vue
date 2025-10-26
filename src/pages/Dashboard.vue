<template>
  <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <!-- Header -->
    <div
      class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4"
    >
      <h1 class="text-2xl font-bold">Welcome, {{ user?.name || "User" }}</h1>

      <div class="flex gap-2 flex-wrap">
        <button
          @click="goToTickets"
          class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Manage Tickets
        </button>
      </div>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-4 gap-6">
      <StatCard
        title="Total Tickets"
        :value="totalTickets"
        color="bg-blue-500"
      />
      <StatCard
        title="Open Tickets"
        :value="openTickets"
        color="bg-green-500"
      />
      <StatCard
        title="In Progress"
        :value="inProgressTickets"
        color="bg-yellow-500"
      />
      <StatCard
        title="Resolved Tickets"
        :value="resolvedTickets"
        color="bg-gray-500"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";
import { useTicketStore } from "../stores/ticket";
import StatCard from "../components/StatCard.vue";

const router = useRouter();
const auth = useAuthStore();
const ticketsStore = useTicketStore();

const user = computed(() => auth.user);
const tickets = computed(() => ticketsStore.tickets);

const totalTickets = computed(() => tickets.value.length);
const openTickets = computed(
  () => tickets.value.filter((t) => t.status === "open").length
);
const inProgressTickets = computed(
  () => tickets.value.filter((t) => t.status === "in_progress").length
);
const resolvedTickets = computed(
  () => tickets.value.filter((t) => t.status === "closed").length
);

function goToTickets() {
  router.push("/tickets");
}
</script>
