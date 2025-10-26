<template>
  <div
    :class="[
      'flex items-center justify-between p-4 rounded-lg shadow-md text-white',
      color,
    ]"
  >
    <!-- Left: Title & Value -->
    <div>
      <h3 class="text-sm font-medium">{{ title }}</h3>
      <p class="text-2xl font-semibold mt-1">{{ value }}</p>
    </div>

    <!-- Right: Icon (optional) -->
    <div v-if="icon" class="text-3xl">
      <component :is="icon" />
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },
  icon: {
    type: [Object, String, Function],
    default: null,
  },
  color: {
    type: String,
    default: "bg-blue-500",
  },
});
</script>
