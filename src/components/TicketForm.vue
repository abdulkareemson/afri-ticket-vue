<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center p-4">
    <form
      @submit.prevent="handleSubmit"
      class="w-full max-w-lg bg-white p-6 rounded-lg shadow-md space-y-4"
    >
      <h2 class="text-2xl font-bold text-center mb-4">
        {{ initialData ? "Edit Ticket" : "Create Ticket" }}
      </h2>

      <div>
        <label class="block font-medium mb-1">Title</label>
        <input
          v-model="form.title"
          type="text"
          name="title"
          class="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <p v-if="errors.title" class="text-red-500 text-sm mt-1">
          {{ errors.title }}
        </p>
      </div>

      <div>
        <label class="block font-medium mb-1">Description</label>
        <textarea
          v-model="form.description"
          name="description"
          class="w-full border border-gray-300 rounded px-3 py-2 h-28 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <p v-if="errors.description" class="text-red-500 text-sm mt-1">
          {{ errors.description }}
        </p>
      </div>

      <div>
        <label class="block font-medium mb-1">Priority</label>
        <select
          v-model="form.priority"
          name="priority"
          class="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option v-for="p in priorities" :key="p" :value="p">
            {{ p.charAt(0).toUpperCase() + p.slice(1) }}
          </option>
        </select>
      </div>

      <button
        type="submit"
        class="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
      >
        {{ initialData ? "Update Ticket" : "Create Ticket" }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from "vue";
import { useTicketStore } from "../stores/ticket";
import { TICKET_PRIORITIES } from "../utils/constants";
import { validateTicket } from "../utils/validations";

const props = defineProps({
  initialData: { type: Object, default: null },
  onSubmitSuccess: { type: Function, default: null },
});

const { createTicket, updateTicket } = useTicketStore();

const form = ref({
  title: "",
  description: "",
  priority: TICKET_PRIORITIES.LOW,
});

const errors = ref({});
const priorities = Object.values(TICKET_PRIORITIES);

onMounted(() => {
  if (props.initialData) form.value = { ...props.initialData };
});

const handleSubmit = () => {
  const validationErrors = validateTicket(form.value);
  if (Object.keys(validationErrors).length) {
    errors.value = validationErrors;
    return;
  }

  if (props.initialData) {
    updateTicket(props.initialData.id, form.value);
  } else {
    createTicket(form.value);
    form.value = {
      title: "",
      description: "",
      priority: TICKET_PRIORITIES.LOW,
    };
  }

  errors.value = {};
  if (props.onSubmitSuccess) props.onSubmitSuccess();
};
</script>
