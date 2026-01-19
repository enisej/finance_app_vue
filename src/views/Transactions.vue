<template>
  <div class="px-4 py-6">
    <!-- Header -->
    <div class="flex justify-between items-center mb-4">
      <h1 class="text-2xl font-bold text-gray-900">Transactions</h1>
      <router-link
        to="/transactions/create"
        class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add Transaction
      </router-link>
    </div>

    <!-- Filters -->
    <div class="bg-white rounded shadow p-4 mb-4">
      <form
        @submit.prevent="applyFilters"
        class="flex flex-col md:flex-row gap-2"
      >
        <select
          v-model="filters.type"
          class="px-3 py-2 border rounded w-full md:w-1/3"
        >
          <option value="">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
          <option value="transfer">Transfer</option>
        </select>

        <select
          v-model="filters.account"
          class="px-3 py-2 border rounded w-full md:w-1/3"
        >
          <option value="">All Accounts</option>
          <option v-for="acc in accounts" :key="acc.id" :value="acc.id">
            {{ acc.name }}
          </option>
        </select>

        <button
          type="submit"
          class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded w-full md:w-auto"
        >
          Filter
        </button>
      </form>
    </div>

    <!-- Transactions Table -->
    <div v-if="loading" class="text-center py-8 text-gray-600">
      Loading transactions...
    </div>

    <div v-else>
      <div
        v-if="transactions.length"
        class="overflow-x-auto bg-white rounded shadow"
      >
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-4 py-2 text-left text-sm font-medium text-gray-500">
                Date
              </th>
              <th class="px-4 py-2 text-left text-sm font-medium text-gray-500">
                Category
              </th>
              <th class="px-4 py-2 text-left text-sm font-medium text-gray-500">
                Account
              </th>
              <th class="px-4 py-2 text-left text-sm font-medium text-gray-500">
                Type
              </th>
              <th class="px-4 py-2 text-left text-sm font-medium text-gray-500">
                Amount
              </th>
              <th class="px-4 py-2 text-left text-sm font-medium text-gray-500">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="t in transactions" :key="t.id" class="hover:bg-gray-50">
              <td class="px-4 py-2 text-sm text-gray-900">
                {{ new Date(t.date).toLocaleDateString() }}
              </td>
              <td class="px-4 py-2 text-sm text-gray-900">
                {{ t.category?.name || "N/A" }}
              </td>
              <td class="px-4 py-2 text-sm text-gray-900">
                {{ t.account.name }}
              </td>
              <td class="px-4 py-2 text-sm">
                <span
                  :class="{
                    'bg-green-100 text-green-800 px-2 py-1 rounded':
                      t.transaction_type === 'income',
                    'bg-red-100 text-red-800 px-2 py-1 rounded':
                      t.transaction_type === 'expense',
                    'bg-blue-100 text-blue-800 px-2 py-1 rounded':
                      t.transaction_type === 'transfer',
                  }"
                >
                  {{ t.transaction_type }}
                </span>
              </td>
              <td
                class="px-4 py-2 text-sm font-semibold"
                :class="{
                  'text-green-600': t.transaction_type === 'income',
                  'text-red-600': t.transaction_type === 'expense',
                  'text-blue-600': t.transaction_type === 'transfer',
                }"
              >
                {{
                  t.transaction_type === "income"
                    ? "+"
                    : t.transaction_type === "expense"
                      ? "-"
                      : ""
                }}${{ parseFloat(t.amount).toFixed(2) }}
              </td>
              <td class="px-4 py-2 text-sm">
                <router-link
                  :to="`/transactions/${t.id}/edit`"
                  class="text-blue-600 hover:underline mr-2"
                  >Edit</router-link
                >
                <router-link
                  :to="`/transactions/${t.id}/delete`"
                  class="text-red-600 hover:underline"
                  >Delete</router-link
                >
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p v-else class="text-center text-gray-500 py-8">
        No transactions found.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { transactionsAPI, accountsAPI } from "../services/api";

const loading = ref(true);
const transactions = ref([]);
const accounts = ref([]);
const filters = ref({ type: "", account: "" });

const fetchTransactions = async () => {
  loading.value = true;
  try {
    const accountsRes = await accountsAPI.getAll();
    accounts.value = accountsRes.data.results || accountsRes.data || [];

    const query = new URLSearchParams();
    if (filters.value.type) query.append("type", filters.value.type);
    if (filters.value.account) query.append("account", filters.value.account);

    const transactionsRes = await transactionsAPI.getAll({ params: query });
    transactions.value =
      transactionsRes.data.results || transactionsRes.data || [];
  } catch (error) {
    console.error(error);
  } finally {
    loading.value = false;
  }
};

const applyFilters = () => {
  fetchTransactions();
};

onMounted(fetchTransactions);
</script>
