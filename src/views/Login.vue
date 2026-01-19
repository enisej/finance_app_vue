<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="max-w-md w-full p-6 bg-white rounded shadow space-y-6">
      <h2 class="text-center text-2xl font-bold text-gray-900">Sign In</h2>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <div v-if="error" class="text-red-600 text-sm">{{ error }}</div>

        <input
          v-model="credentials.username"
          type="text"
          placeholder="Username"
          required
          class="w-full px-4 py-2 border rounded"
        />
        <input
          v-model="credentials.password"
          type="password"
          placeholder="Password"
          required
          class="w-full px-4 py-2 border rounded"
        />

        <button
          type="submit"
          class="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded"
        >
          {{ loading ? "Signing in..." : "Sign In" }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";

const router = useRouter();
const authStore = useAuthStore();

const credentials = ref({ username: "", password: "" });
const loading = ref(false);
const error = ref("");

const handleLogin = async () => {
  loading.value = true;
  error.value = "";

  const result = await authStore.login(credentials.value);
  if (result.success) router.push("/");
  else error.value = "Invalid username or password";

  loading.value = false;
};
</script>
