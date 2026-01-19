<template>
  <div class="px-4 py-6">
    <div class="flex justify-between items-center mb-4">
      <h1 class="text-2xl font-bold text-gray-900">Categories</h1>
      <router-link
        to="/categories/create"
        class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add Category
      </router-link>
    </div>

    <div v-if="loading" class="text-center py-8 text-gray-600">
      Loading categories...
    </div>

    <div v-else>
      <div
        v-if="categories.length"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        <div
          v-for="cat in categories"
          :key="cat.id"
          class="bg-white shadow rounded p-4"
        >
          <h3 class="text-lg font-semibold text-gray-900 mb-1">
            {{ cat.name }}
          </h3>
          <p class="text-sm text-gray-500 mb-2">Type: {{ cat.type }}</p>
          <p v-if="cat.description" class="text-sm text-gray-500 mb-4">
            {{ cat.description }}
          </p>
          <div class="flex justify-between text-sm">
            <router-link
              :to="`/categories/${cat.id}/edit`"
              class="text-blue-600 hover:underline"
              >Edit</router-link
            >
            <router-link
              :to="`/categories/${cat.id}/delete`"
              class="text-red-600 hover:underline"
              >Delete</router-link
            >
          </div>
        </div>
      </div>
      <p v-else class="text-center text-gray-500 py-8">No categories found.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { categoriesAPI } from "../services/api";

const loading = ref(true);
const categories = ref([]);

const fetchCategories = async () => {
  loading.value = true;
  try {
    const res = await categoriesAPI.getAll();
    categories.value = res.data.results || res.data || [];
  } catch (error) {
    console.error(error);
  } finally {
    loading.value = false;
  }
};

onMounted(fetchCategories);
</script>
