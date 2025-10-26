<template>
  <div
    class="bg-white shadow-md rounded-lg p-4 cursor-pointer hover:shadow-lg transition"
    @click="onClick"
  >
    <!-- Title -->
    <h3 class="text-lg font-semibold mb-2">{{ ticket.title }}</h3>

    <!-- Description -->
    <p class="text-gray-600 mb-4">
      {{ truncatedDescription }}
    </p>

    <!-- Status & Priority -->
    <div class="flex items-center justify-between mb-4">
      <span
        class="px-2 py-1 rounded text-sm"
        :class="STATUS_COLORS[ticket.status]"
      >
        {{ ticket.status.replace("_", " ").toUpperCase() }}
      </span>
      <span
        class="px-2 py-1 rounded text-sm"
        :class="PRIORITY_COLORS[ticket.priority]"
      >
        {{ ticket.priority.toUpperCase() }}
      </span>
    </div>

    <!-- Actions -->
    <div class="flex justify-end gap-2">
      <button
        v-if="onEdit"
        @click.stop="() => onEdit(ticket)"
        class="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
      >
        Edit
      </button>
      <button
        v-if="onDelete"
        @click.stop="() => onDelete(ticket)"
        class="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
      >
        Delete
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { STATUS_COLORS, PRIORITY_COLORS } from "../utils/constants";

const props = defineProps({
  ticket: { type: Object, required: true },
  onEdit: { type: Function, default: null },
  onDelete: { type: Function, default: null },
  onClick: { type: Function, default: null },
});

const truncatedDescription = computed(() =>
  props.ticket.description.length > 100
    ? props.ticket.description.slice(0, 100) + "..."
    : props.ticket.description
);
</script>
