// src/stores/ticket.js
import { defineStore } from "pinia";
import { ref, watch, onMounted } from "vue";
import { STORAGE_KEYS } from "../utils/constants";

export const useTicketStore = defineStore("tickets", () => {
  const tickets = ref([]);

  // --- Load tickets from localStorage on mount ---
  onMounted(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TICKETS);
      if (saved) tickets.value = JSON.parse(saved);
    } catch (err) {
      console.error("Failed to load tickets:", err);
    }
  });

  // --- Persist tickets on every change ---
  watch(
    tickets,
    (newTickets) => {
      localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(newTickets));
    },
    { deep: true }
  );

  // --- CRUD Operations ---
  const createTicket = (data) => {
    const newTicket = {
      id: Date.now().toString(),
      ...data,
      status: "open",
      priority: data.priority || "medium",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    tickets.value.push(newTicket);
  };

  const updateTicket = (id, updates) => {
    tickets.value = tickets.value.map((ticket) =>
      ticket.id === id
        ? { ...ticket, ...updates, updatedAt: new Date().toISOString() }
        : ticket
    );
  };

  const deleteTicket = (id) => {
    tickets.value = tickets.value.filter((ticket) => ticket.id !== id);
  };

  const updateTicketStatus = (id, newStatus) => {
    tickets.value = tickets.value.map((ticket) =>
      ticket.id === id
        ? { ...ticket, status: newStatus, updatedAt: new Date().toISOString() }
        : ticket
    );
  };

  const updateTicketPriority = (id, newPriority) => {
    tickets.value = tickets.value.map((ticket) =>
      ticket.id === id
        ? {
            ...ticket,
            priority: newPriority,
            updatedAt: new Date().toISOString(),
          }
        : ticket
    );
  };

  return {
    tickets,
    createTicket,
    updateTicket,
    deleteTicket,
    updateTicketStatus,
    updateTicketPriority,
  };
});
