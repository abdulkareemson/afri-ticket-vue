<template>
  <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <!-- Header -->
    <div
      class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4"
    >
      <h1 class="text-2xl font-bold">Manage Tickets</h1>
      <button
        @click="openCreateModal"
        class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        + New Ticket
      </button>
    </div>

    <!-- Tickets Grid -->
    <div
      v-if="tickets.length"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      <TicketCard
        v-for="ticket in tickets"
        :key="ticket.id"
        :ticket="ticket"
        :onEdit="openEditModal"
        :onDelete="openDeleteModal"
        :onClick="() => goToDetails(ticket.id)"
      />
    </div>

    <!-- Empty State -->
    <div v-else class="text-center text-gray-500 mt-10">
      No tickets found. Create one to get started.
    </div>

    <!-- Create/Edit Modal -->
    <div
      v-if="showFormModal"
      class="fixed inset-0 z-40 flex items-center justify-center bg-black bg-opacity-50"
    >
      <div class="bg-white rounded-lg shadow-lg w-full max-w-lg p-6 relative">
        <button
          class="absolute top-2 right-3 text-gray-500 hover:text-gray-700"
          @click="closeFormModal"
        >
          ✕
        </button>
        <TicketForm
          :initialData="editingTicket"
          :onSubmitSuccess="closeFormModal"
        />
      </div>
    </div>

    <!-- Confirm Delete Modal -->
    <ModalConfirm
      :isOpen="showDeleteConfirm"
      title="Delete Ticket?"
      message="Are you sure you want to delete this ticket? This action cannot be undone."
      :onConfirm="confirmDelete"
      :onCancel="closeDeleteModal"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useTicketStore } from "../stores/ticket";
import TicketCard from "../components/TicketCard.vue";
import TicketForm from "../components/TicketForm.vue";
import ModalConfirm from "../components/ModalConfirm.vue";

const router = useRouter();
const { tickets, deleteTicket } = useTicketStore();

// --- Modal & State ---
const showFormModal = ref(false);
const showDeleteConfirm = ref(false);
const editingTicket = ref(null);
const deletingTicketId = ref(null);

// --- Actions ---
const openCreateModal = () => {
  editingTicket.value = null;
  showFormModal.value = true;
};

const openEditModal = (ticket) => {
  editingTicket.value = ticket;
  showFormModal.value = true;
};

const closeFormModal = () => {
  showFormModal.value = false;
  editingTicket.value = null;
};

const openDeleteModal = (ticket) => {
  deletingTicketId.value = ticket.id;
  showDeleteConfirm.value = true;
};

const closeDeleteModal = () => {
  showDeleteConfirm.value = false;
  deletingTicketId.value = null;
};

const confirmDelete = () => {
  if (deletingTicketId.value) deleteTicket(deletingTicketId.value);
  closeDeleteModal();
};

const goToDetails = (id) => {
  router.push(`/tickets/${id}`);
};
</script>
