<template>
  <div class="px-4 py-6">
    <!-- Header -->
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-gray-900">Dashboard</h1>
      <p class="text-gray-600 mt-1">Welcome to your Finance App</p>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="text-center py-12 text-gray-600">
      Loading data...
    </div>

    <!-- Stats -->
    <div
      v-else
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
    >
      <div class="p-4 bg-white rounded shadow">
        <p class="text-sm text-gray-500">Total Balance</p>
        <p class="text-xl font-semibold text-gray-900">
          ${{ totalBalance.toFixed(2) }}
        </p>
      </div>

      <div class="p-4 bg-white rounded shadow">
        <p class="text-sm text-gray-500">Accounts</p>
        <p class="text-xl font-semibold text-gray-900">{{ accounts.length }}</p>
      </div>

      <div class="p-4 bg-white rounded shadow">
        <p class="text-sm text-gray-500">Income (Month)</p>
        <p class="text-xl font-semibold text-green-600">
          ${{ summary.income?.toFixed(2) || "0.00" }}
        </p>
      </div>

      <div class="p-4 bg-white rounded shadow">
        <p class="text-sm text-gray-500">Expenses (Month)</p>
        <p class="text-xl font-semibold text-red-600">
          ${{ summary.expenses?.toFixed(2) || "0.00" }}
        </p>
      </div>
    </div>

    <!-- Recent Transactions -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div class="p-4 bg-white rounded shadow">
        <div class="flex justify-between mb-2">
          <h2 class="font-semibold text-gray-900">Recent Transactions</h2>
          <router-link
            to="/transactions"
            class="text-blue-600 text-sm hover:underline"
            >View All</router-link
          >
        </div>
        <div v-if="recentTransactions.length">
          <div
            v-for="t in recentTransactions"
            :key="t.id"
            class="flex justify-between py-2 border-b"
          >
            <div>
              <p class="text-sm text-gray-900">
                {{ t.category?.name || "No Category" }}
              </p>
              <p class="text-xs text-gray-500">
                {{ new Date(t.date).toLocaleDateString() }}
              </p>
            </div>
            <div
              :class="
                t.transaction_type === 'income'
                  ? 'text-green-600 font-semibold'
                  : 'text-red-600 font-semibold'
              "
            >
              {{ t.transaction_type === "income" ? "+" : "-" }}${{
                parseFloat(t.amount).toFixed(2)
              }}
            </div>
          </div>
        </div>
        <p v-else class="text-gray-500 text-center py-4">
          No transactions yet.
        </p>
      </div>

      <!-- Active Goals -->
      <div class="p-4 bg-white rounded shadow">
        <div class="flex justify-between mb-2">
          <h2 class="font-semibold text-gray-900">Active Goals</h2>
          <router-link to="/goals" class="text-blue-600 text-sm hover:underline"
            >View All</router-link
          >
        </div>
        <div v-if="activeGoals.length">
          <div v-for="goal in activeGoals" :key="goal.id" class="mb-3">
            <div class="flex justify-between text-sm text-gray-900">
              <span>{{ goal.name }}</span>
              <span class="text-blue-600"
                >{{ goal.progress_percentage.toFixed(0) }}%</span
              >
            </div>
            <div class="w-full bg-gray-200 h-2 rounded mb-1">
              <div
                class="bg-blue-600 h-2 rounded"
                :style="{
                  width: `${Math.min(goal.progress_percentage, 100)}%`,
                }"
              ></div>
            </div>
            <div class="flex justify-between text-xs text-gray-500">
              <span
                >${{ parseFloat(goal.current_amount).toFixed(2) }} / ${{
                  parseFloat(goal.target_amount).toFixed(2)
                }}</span
              >
              <span>{{ new Date(goal.target_date).toLocaleDateString() }}</span>
            </div>
          </div>
        </div>
        <p v-else class="text-gray-500 text-center py-4">No active goals.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { accountsAPI, transactionsAPI, goalsAPI } from "../services/api";

const loading = ref(true);
const totalBalance = ref(0);
const accounts = ref([]);
const summary = ref({});
const recentTransactions = ref([]);
const activeGoals = ref([]);

const fetchDashboardData = async () => {
  try {
    const [balanceRes, accountsRes, summaryRes, transactionsRes, goalsRes] =
      await Promise.all([
        accountsAPI.getTotalBalance(),
        accountsAPI.getAll(),
        transactionsAPI.getSummary(),
        transactionsAPI.getRecent(),
        goalsAPI.getActive(),
      ]);

    totalBalance.value = balanceRes.data.total_balance || 0;
    accounts.value = accountsRes.data.results || accountsRes.data || [];
    summary.value = summaryRes.data || {};
    recentTransactions.value = transactionsRes.data || [];
    activeGoals.value = (goalsRes.data.results || goalsRes.data || []).slice(
      0,
      5,
    );
  } catch (error) {
    console.error(error);
  } finally {
    loading.value = false;
  }
};

onMounted(fetchDashboardData);
</script>
