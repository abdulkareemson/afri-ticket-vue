<template>
  <main class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <div class="w-full max-w-5xl px-4 sm:px-6 lg:px-8">
      <transition name="fade-slide" appear>
        <div
          class="flex flex-col md:flex-row items-center gap-8 w-full md:w-auto p-6 sm:p-8 bg-white rounded-2xl shadow-lg mx-auto"
        >
          <!-- Left side -->
          <div
            class="flex flex-col items-center md:items-start text-center md:text-left md:w-1/2 gap-4"
          >
            <img
              src="@/assets/logo.png"
              alt="AfriTicket Logo"
              class="h-16 mb-2"
            />
            <h2 class="text-3xl font-bold text-gray-800">Create Account</h2>
            <p class="text-gray-600">
              Sign up to start managing your events and tickets effortlessly.
            </p>
          </div>

          <!-- Right side: Form -->
          <form
            @submit.prevent="handleSubmit"
            class="flex flex-col gap-4 w-full md:w-1/2"
          >
            <label class="block">
              <span class="text-sm font-medium text-gray-700">Name</span>
              <input
                v-model="name"
                placeholder="Your full name"
                class="mt-1 w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
                required
              />
            </label>

            <label class="block">
              <span class="text-sm font-medium text-gray-700">Email</span>
              <input
                type="email"
                v-model="email"
                placeholder="you@example.com"
                class="mt-1 w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
                required
              />
            </label>

            <label class="block">
              <span class="text-sm font-medium text-gray-700">Password</span>
              <input
                type="password"
                v-model="password"
                placeholder="********"
                class="mt-1 w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
                required
              />
            </label>

            <button
              type="submit"
              class="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
              :disabled="loading"
            >
              {{ loading ? "Creating..." : "Sign Up" }}
            </button>

            <p class="mt-2 text-center text-gray-600 text-sm">
              Already have an account?
              <RouterLink
                to="/login"
                class="text-blue-600 hover:underline font-medium"
              >
                Login
              </RouterLink>
            </p>
          </form>
        </div>
      </transition>
    </div>
  </main>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { useToast } from "vue-toastification";

const router = useRouter();
const toast = useToast();
const auth = useAuthStore();

const name = ref("");
const email = ref("");
const password = ref("");
const loading = ref(false);

async function handleSubmit() {
  loading.value = true;
  try {
    const success = await auth.signup({
      name: name.value,
      email: email.value,
      password: password.value,
    });
    if (success) {
      toast.success("Account created successfully");
      router.push("/dashboard");
    } else {
      toast.error("Signup failed. Try again.");
    }
  } catch (err) {
    console.error(err);
    toast.error("Signup failed. Try again.");
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.fade-slide-enter-active {
  transition: all 0.6s ease;
}
.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(50px);
}
</style>
