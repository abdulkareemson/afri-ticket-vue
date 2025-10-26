<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
  >
    <div class="bg-white rounded-lg shadow-lg max-w-sm w-full p-6">
      <h2 class="text-lg font-semibold mb-2">{{ title }}</h2>
      <p class="text-gray-600 mb-4">{{ message }}</p>
      <div class="flex justify-end gap-3">
        <button
          @click="onCancel"
          class="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
        >
          Cancel
        </button>
        <button
          @click="onConfirm"
          class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
        >
          Confirm
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  isOpen: { type: Boolean, required: true },
  title: { type: String, default: "Are you sure?" },
  message: { type: String, default: "This action cannot be undone." },
  onConfirm: { type: Function, required: true },
  onCancel: { type: Function, required: true },
});
</script>
