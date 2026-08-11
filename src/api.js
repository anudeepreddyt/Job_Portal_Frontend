import axios from "axios";

const api = axios.create({ baseURL: "/", headers: { "Content-Type": "application/json" } });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("jobportal_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("jobportal_token");
      localStorage.removeItem("jobportal_user");
    }
    return Promise.reject(error);
  }
);

export const userApi = {
  login: (data) => api.post("/users/login", data),
  register: (data) => api.post("/users/register", data),
  profile: () => api.get("/users/profile"),
  updateProfile: (data) => api.patch("/users/PatchUpdateProfile", data),
  changeProfile: (data) => api.put("/users/putChangeProfile", data),
  changePassword: (data) => api.patch("/users/changePassword", data),
  generateOtp: (data) => api.post("/users/generateOTP", data),
  resetPassword: (data) => api.post("/users/resetPassword", data),
  getUsers: (params) => api.get("/users/getusers", { params }),
  getUserByMail: (mail) => api.get(`/users/${encodeURIComponent(mail)}`),
  getUsersBySkill: (skill, params) => api.get(`/users/getUsersBySkill/${encodeURIComponent(skill)}`, { params })
};

export const jobApi = {
  add: (data) => api.post("/job/addjob", data),
  getAll: (params) => api.get("/job/getjobs", { params }),
  update: (jobId, data) => api.put(`/job/updatejob/${encodeURIComponent(jobId)}`, data),
  patchUpdate: (jobId, data) => api.patch(`/job/patchUpdateJob/${encodeURIComponent(jobId)}`, data),
  remove: (jobId, data) => api.delete(`/job/deletejob/${encodeURIComponent(jobId)}`, { data }),
  search: (params) => api.get("/job/searchjob", { params }),
  active: (params) => api.get("/job/getallactivejobs", { params }),
  latest: (params) => api.get("/job/latestjobs", { params })
};

export const applicationApi = {
  apply: (data) => api.post("/application/applyjob", data),
  byUser: (userId) => api.get(`/application/getappliedjobsbyuserid/${encodeURIComponent(userId)}`),
  byJob: (jobId) => api.get(`/application/getapplicantsbyjodid/${encodeURIComponent(jobId)}`),
  updateStatus: (applicationId, newStatus, data) => api.post(`/application/updateapplicationstatus/${encodeURIComponent(applicationId)}`, data, { params: { newStatus } }),
  byId: (applicationId) => api.get(`/application/getapplicationbyapplicationid/${encodeURIComponent(applicationId)}`),
  remove: (applicationId) => api.delete(`/application/deleteapplicationbyapplicationid/${encodeURIComponent(applicationId)}`)
};

export const aiApi = {
  ask: (question) => api.post(`/ai/ollamaChat/${encodeURIComponent(question)}`)
};

export default api;
