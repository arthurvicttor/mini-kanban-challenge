import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
});

export const taskService = {
  async getTasks() {
    const response = await api.get("/tasks");
    return response.data;
  },

  async createTask(task) {
    const response = await api.post("/tasks", task);
    return response.data;
  },

  async updateTask(id, task) {
    const response = await api.put(`/tasks/${id}`, task);
    return response.data;
  },

  async deleteTask(id) {
    await api.delete(`/tasks/${id}`);
  },
};
