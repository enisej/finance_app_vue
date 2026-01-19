import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:8000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Token ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// API endpoints
export const authAPI = {
  login: (credentials) => axios.post(`${API_BASE_URL}/token/`, credentials),
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },
};

export const categoriesAPI = {
  getAll: () => api.get("/categories/"),
  getById: (id) => api.get(`/categories/${id}/`),
  create: (data) => api.post("/categories/", data),
  update: (id, data) => api.put(`/categories/${id}/`, data),
  delete: (id) => api.delete(`/categories/${id}/`),
  getIncome: () => api.get("/categories/income_categories/"),
  getExpense: () => api.get("/categories/expense_categories/"),
};

export const accountsAPI = {
  getAll: () => api.get("/accounts/"),
  getById: (id) => api.get(`/accounts/${id}/`),
  create: (data) => api.post("/accounts/", data),
  update: (id, data) => api.put(`/accounts/${id}/`, data),
  delete: (id) => api.delete(`/accounts/${id}/`),
  getTotalBalance: () => api.get("/accounts/total_balance/"),
};

export const transactionsAPI = {
  getAll: (params) => api.get("/transactions/", { params }),
  getById: (id) => api.get(`/transactions/${id}/`),
  create: (data) => api.post("/transactions/", data),
  update: (id, data) => api.put(`/transactions/${id}/`, data),
  delete: (id) => api.delete(`/transactions/${id}/`),
  getSummary: () => api.get("/transactions/summary/"),
  getRecent: () => api.get("/transactions/recent/"),
};

export const budgetsAPI = {
  getAll: () => api.get("/budgets/"),
  getById: (id) => api.get(`/budgets/${id}/`),
  create: (data) => api.post("/budgets/", data),
  update: (id, data) => api.put(`/budgets/${id}/`, data),
  delete: (id) => api.delete(`/budgets/${id}/`),
  getCurrentMonth: () => api.get("/budgets/current_month/"),
  getProgress: (id) => api.get(`/budgets/${id}/progress/`),
};

export const goalsAPI = {
  getAll: () => api.get("/goals/"),
  getById: (id) => api.get(`/goals/${id}/`),
  create: (data) => api.post("/goals/", data),
  update: (id, data) => api.put(`/goals/${id}/`, data),
  delete: (id) => api.delete(`/goals/${id}/`),
  getActive: () => api.get("/goals/active/"),
  addProgress: (id, amount) =>
    api.post(`/goals/${id}/add_progress/`, { amount }),
};

export default api;
