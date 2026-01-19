<template>
  <div class="min-h-screen flex flex-col">
    <!-- Navigation Bar -->
    <header
      class="bg-blue-500 text-white px-6 py-4 flex justify-between items-center"
    >
      <h1 class="text-xl font-bold">Finance App</h1>
      <nav class="space-x-4">
        <router-link to="/" class="hover:underline">Dashboard</router-link>
        <router-link to="/accounts" class="hover:underline"
          >Accounts</router-link
        >
        <router-link to="/transactions" class="hover:underline"
          >Transactions</router-link
        >
        <router-link to="/budgets" class="hover:underline">Budgets</router-link>
        <router-link to="/goals" class="hover:underline">Goals</router-link>
        <router-link to="/categories" class="hover:underline"
          >Categories</router-link
        >
        <button
          v-if="isAuthenticated"
          @click="logout"
          class="ml-4 bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
        >
          Logout
        </button>
      </nav>
    </header>

    <!-- Main Content -->
    <main class="flex-1 bg-gray-50 p-6">
      <router-view />
    </main>

    <!-- Footer -->
    <footer class="bg-gray-200 text-gray-700 text-center py-4">
      &copy; 2026 Finance App
    </footer>
  </div>
</template>

<script setup>
import { useAuthStore } from "./stores/auth";
import { useRouter } from "vue-router";

const authStore = useAuthStore();
const router = useRouter();

const isAuthenticated = authStore.isAuthenticated;

function logout() {
  authStore.logout();
  router.push("/login");
}
</script>

<style>
/* Optional global styles */
</style>
