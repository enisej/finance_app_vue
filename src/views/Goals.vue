<template>
  <div class="px-4 py-6">
    <div class="flex justify-between items-center mb-4">
      <h1 class="text-2xl font-bold text-gray-900">Goals</h1>
      <router-link
        to="/goals/create"
        class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add Goal
      </router-link>
    </div>

    <div v-if="loading" class="text-center py-8 text-gray-600">
      Loading goals...
    </div>

    <div v-else>
      <div
        v-if="goals.length"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        <div
          v-for="goal in goals"
          :key="goal.id"
          class="bg-white shadow rounded p-4"
        >
          <h3 class="text-lg font-semibold text-gray-900 mb-1">
            {{ goal.name }}
          </h3>
          <p class="text-sm text-gray-500 mb-2">
            Target: ${{ parseFloat(goal.target_amount).toFixed(2) }}
          </p>
          <p class="text-sm text-gray-500 mb-2">
            Current: ${{ parseFloat(goal.current_amount).toFixed(2) }}
          </p>
          <p class="text-sm text-gray-500 mb-4">
            Due: {{ new Date(goal.target_date).toLocaleDateString() }}
          </p>
          <div class="w-full bg-gray-200 h-2 rounded mb-2">
            <div
              class="bg-blue-600 h-2 rounded"
              :style="{ width: `${Math.min(goal.progress_percentage, 100)}%` }"
            ></div>
          </div>
          <div class="flex justify-between text-sm">
            <router-link
              :to="`/goals/${goal.id}/edit`"
              class="text-blue-600 hover:underline"
              >Edit</router-link
            >
            <router-link
              :to="`/goals/${goal.id}/delete`"
              class="text-red-600 hover:underline"
              >Delete</router-link
            >
          </div>
        </div>
      </div>
      <p v-else class="text-center text-gray-500 py-8">No goals found.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { goalsAPI } from "../services/api";

const loading = ref(true);
const goals = ref([]);

const fetchGoals = async () => {
  loading.value = true;
  try {
    const res = await goalsAPI.getAll();
    goals.value = res.data.results || res.data || [];
  } catch (error) {
    console.error(error);
  } finally {
    loading.value = false;
  }
};

onMounted(fetchGoals);
</script>
