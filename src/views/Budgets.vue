<template>
  <div class="px-4 py-6">
    <div class="flex justify-between items-center mb-4">
      <h1 class="text-2xl font-bold text-gray-900">Budgets</h1>
      <router-link
        to="/budgets/create"
        class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add Budget
      </router-link>
    </div>

    <div v-if="loading" class="text-center py-8 text-gray-600">
      Loading budgets...
    </div>

    <div v-else>
      <div
        v-if="budgets.length"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        <div
          v-for="budget in budgets"
          :key="budget.id"
          class="bg-white shadow rounded p-4"
        >
          <h3 class="text-lg font-semibold text-gray-900 mb-1">
            {{ budget.name }}
          </h3>
          <p class="text-sm text-gray-500 mb-2">
            Target: ${{ parseFloat(budget.amount).toFixed(2) }}
          </p>
          <p class="text-sm text-gray-500 mb-4">
            Spent: ${{ parseFloat(budget.spent).toFixed(2) }}
          </p>
          <div class="flex justify-between text-sm">
            <router-link
              :to="`/budgets/${budget.id}/edit`"
              class="text-blue-600 hover:underline"
              >Edit</router-link
            >
            <router-link
              :to="`/budgets/${budget.id}/delete`"
              class="text-red-600 hover:underline"
              >Delete</router-link
            >
          </div>
        </div>
      </div>
      <p v-else class="text-center text-gray-500 py-8">No budgets found.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { budgetsAPI } from "../services/api";

const loading = ref(true);
const budgets = ref([]);

const fetchBudgets = async () => {
  loading.value = true;
  try {
    const res = await budgetsAPI.getAll();
    budgets.value = res.data.results || res.data || [];
  } catch (error) {
    console.error(error);
  } finally {
    loading.value = false;
  }
};

onMounted(fetchBudgets);
</script>
