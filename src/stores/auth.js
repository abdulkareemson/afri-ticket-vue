// src/stores/auth.js
import { defineStore } from "pinia";
import { ref, computed, watchEffect } from "vue";
import { useRouter } from "vue-router";
import { getSession, setSession, clearSession } from "../utils/storage";
import { fakeLogin, fakeSignup } from "../utils/fakeApi";

export const useAuthStore = defineStore("auth", () => {
  const router = useRouter();

  const user = ref(null);
  const loading = ref(true);

  // --- Restore session ---
  watchEffect(() => {
    const existingSession = getSession();
    if (existingSession?.user) {
      user.value = existingSession.user;
    }
    loading.value = false;
  });

  // --- Signup ---
  const signup = async (credentials) => {
    loading.value = true;
    try {
      const newUser = await fakeSignup(credentials);
      setSession({ user: newUser });
      user.value = newUser;
      router.push("/dashboard");
      return true;
    } catch (error) {
      console.error("Signup error:", error);
      return false;
    } finally {
      loading.value = false;
    }
  };

  // --- Login ---
  const login = async (credentials) => {
    loading.value = true;
    try {
      const loggedInUser = await fakeLogin(credentials);
      setSession({ user: loggedInUser });
      user.value = loggedInUser;
      router.push("/dashboard");
      return true;
    } catch (error) {
      console.error("Login error:", error);
      return false;
    } finally {
      loading.value = false;
    }
  };

  // --- Logout ---
  const logout = () => {
    clearSession();
    user.value = null;
    router.push("/login");
  };

  const isAuthenticated = computed(() => !!user.value);

  return {
    user,
    loading,
    isAuthenticated,
    login,
    signup,
    logout,
  };
});
