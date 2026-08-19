import axios from "axios";

// Set REACT_APP_API_URL in a .env file if your backend isn't on localhost:8000
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";

const client = axios.create({ baseURL: API_URL });

export const api = {
  listProjects: () => client.get("/api/projects").then((r) => r.data),
  getProject: (id) => client.get(`/api/projects/${id}`).then((r) => r.data),
  createProject: (data) => client.post("/api/projects", data).then((r) => r.data),
  updateProject: (id, data) => client.put(`/api/projects/${id}`, data).then((r) => r.data),
  deleteProject: (id) => client.delete(`/api/projects/${id}`),
  getConflicts: () => client.get("/api/conflicts").then((r) => r.data),
  getDashboardStats: () => client.get("/api/dashboard/stats").then((r) => r.data),
  runWhatIf: (project_id, delay_days) =>
    client.post("/api/whatif", { project_id, delay_days }).then((r) => r.data),
};

export const DEPARTMENTS = ["Water", "Gas", "Road", "Electricity", "Drainage", "Telecom"];
export const PRIORITIES = ["Low", "Medium", "High", "Critical"];

export const DEPARTMENT_COLORS = {
  Water: "#2E7DAF",
  Gas: "#E8A33D",
  Road: "#6B7A8F",
  Electricity: "#C9A227",
  Drainage: "#3C9D6B",
  Telecom: "#8B5FBF",
};

export default api;
