<template>
  <div class="px-4 py-6">
    <div class="flex justify-between items-center mb-4">
      <h1 class="text-2xl font-bold text-gray-900">Accounts</h1>
      <router-link
        to="/accounts/create"
        class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add Account
      </router-link>
    </div>

    <div v-if="loading" class="text-center py-12 text-gray-600">
      Loading accounts...
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="account in accounts"
        :key="account.id"
        class="p-4 bg-white rounded shadow"
      >
        <p class="text-sm text-gray-500">Name</p>
        <p class="text-lg font-semibold text-gray-900">{{ account.name }}</p>

        <p class="text-sm text-gray-500 mt-2">Type</p>
        <p class="text-gray-900">{{ account.account_type }}</p>

        <p class="text-sm text-gray-500 mt-2">Balance</p>
        <p class="text-gray-900 font-semibold">
          ${{ parseFloat(account.balance).toFixed(2) }}
        </p>

        <div class="mt-4 flex space-x-2">
          <router-link
            :to="`/accounts/${account.id}/edit`"
            class="flex-1 bg-blue-500 hover:bg-blue-600 text-white text-center py-1 rounded text-sm"
          >
            Edit
          </router-link>
          <router-link
            :to="`/accounts/${account.id}/delete`"
            class="flex-1 bg-red-500 hover:bg-red-600 text-white text-center py-1 rounded text-sm"
          >
            Delete
          </router-link>
        </div>
      </div>
    </div>

    <p v-if="!accounts.length" class="text-gray-500 text-center py-12">
      No accounts found.
    </p>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { accountsAPI } from "../services/api";

const loading = ref(true);
const accounts = ref([]);

const fetchAccounts = async () => {
  try {
    const res = await accountsAPI.getAll();
    accounts.value = res.data.results || res.data || [];
  } catch (error) {
    console.error(error);
  } finally {
    loading.value = false;
  }
};

onMounted(fetchAccounts);
</script>
