import api from "./axios";

export const authAPI = {
  register: (payload) => api.post("/auth/register", payload),
  login: (payload) => api.post("/auth/login", payload),
  logout: () => api.post("/auth/logout"),
  getMe: () => api.get("/auth/me"),
};

export const noticeAPI = {
  getAll: (params) => api.get("/notices", { params }),
  getById: (id) => api.get(`/notices/${id}`),
  create: (payload) => api.post("/notices", payload),
  update: (id, payload) => api.put(`/notices/${id}`, payload),
  remove: (id) => api.delete(`/notices/${id}`),
};

export const courseAPI = {
  getAll: (params) => api.get("/courses", { params }),
  getById: (id) => api.get(`/courses/${id}`),
  create: (payload) => api.post("/courses", payload),
  update: (id, payload) => api.put(`/courses/${id}`, payload),
  remove: (id) => api.delete(`/courses/${id}`),
};

export const resultAPI = {
  getAll: (params) => api.get("/results", { params }),
  getById: (id) => api.get(`/results/${id}`),
  create: (payload) => api.post("/results", payload),
  update: (id, payload) => api.put(`/results/${id}`, payload),
  remove: (id) => api.delete(`/results/${id}`),
};

export const userAPI = {
  getAll: (params) => api.get("/users", { params }),
  getById: (id) => api.get(`/users/${id}`),
  create: (payload) => api.post("/users", payload),
  update: (id, payload) => api.put(`/users/${id}`, payload),
  remove: (id) => api.delete(`/users/${id}`),
};
