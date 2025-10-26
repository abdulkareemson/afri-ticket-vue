<template>
  <div class="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-bold">Ticket Details</h1>
      <button
        @click="goBack"
        class="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded transition"
      >
        ← Back
      </button>
    </div>

    <!-- Ticket Info -->
    <div
      v-if="ticket"
      class="bg-white p-6 rounded-lg shadow-md space-y-4 border border-gray-100"
    >
      <div class="flex justify-between items-center">
        <h2 class="text-xl font-semibold">{{ ticket.title }}</h2>
        <span
          class="px-3 py-1 text-sm rounded-full font-medium"
          :class="statusColor(ticket.status)"
        >
          {{ formatStatus(ticket.status) }}
        </span>
      </div>

      <p class="text-gray-700">{{ ticket.description }}</p>

      <div
        class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-600 mt-4"
      >
        <p><strong>Priority:</strong> {{ ticket.priority }}</p>
        <p><strong>Created:</strong> {{ formatDate(ticket.createdAt) }}</p>
        <p><strong>Updated:</strong> {{ formatDate(ticket.updatedAt) }}</p>
      </div>

      <!-- Actions -->
      <div class="flex gap-3 mt-6 flex-wrap">
        <button
          @click="updateStatus('in_progress')"
          class="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
        >
          Mark In Progress
        </button>
        <button
          @click="updateStatus('closed')"
          class="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
        >
          Mark Resolved
        </button>
        <button
          @click="deleteTicket(ticket.id)"
          class="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
        >
          Delete Ticket
        </button>
      </div>
    </div>

    <!-- Not Found -->
    <div v-else class="text-center text-gray-500 mt-16">
      <p>Ticket not found.</p>
    </div>
  </div>
</template>

<script setup>
import { useRoute, useRouter } from "vue-router";
import { useTicketStore } from "../stores/ticket";
import { computed } from "vue";

// --- Setup ---
const route = useRoute();
const router = useRouter();
const ticketStore = useTicketStore();

const ticket = computed(() =>
  ticketStore.tickets.find((t) => t.id === route.params.id)
);

// --- Helpers ---
function goBack() {
  router.push("/tickets");
}

function updateStatus(newStatus) {
  if (ticket.value) {
    ticketStore.updateTicketStatus(ticket.value.id, newStatus);
  }
}

function deleteTicket(id) {
  if (confirm("Are you sure you want to delete this ticket?")) {
    ticketStore.deleteTicket(id);
    router.push("/tickets");
  }
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleString();
}

function formatStatus(status) {
  if (status === "in_progress") return "In Progress";
  if (status === "closed") return "Resolved";
  return "Open";
}

function statusColor(status) {
  if (status === "in_progress") return "bg-yellow-100 text-yellow-800";
  if (status === "closed") return "bg-green-100 text-green-800";
  return "bg-blue-100 text-blue-800";
}
</script>
