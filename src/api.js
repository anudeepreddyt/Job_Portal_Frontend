import axios from "axios";


const api = axios.create({
    baseURL: "https://job-portal-apigateway-service.onrender.com",
    headers: {
        "Content-Type": "application/json",
    },
});

// Add JWT token to every request
api.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem("jobportal_token");

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
);

// Handle unauthorized responses
api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        localStorage.removeItem("jobportal_token");
        localStorage.removeItem("jobportal_user");

        // Optional: redirect to login
        // window.location.href = "/login";
      }

      return Promise.reject(error);
    }
);

// ==================== USER APIs ====================

export const userApi = {
  // Register
  register: (data) => api.post("/users/register", data),

  // Login
  login: (data) => api.post("/users/login", data),

  // Get logged-in user profile
  profile: () => api.get("/users/profile"),

  // Update profile - PATCH
  updateProfile: (data) =>
      api.patch("/users/PatchUpdateProfile", data),

  // Change profile - PUT
  changeProfile: (data) =>
      api.put("/users/putChangeProfile", data),

  // Change password
  changePassword: (data) =>
      api.patch("/users/changePassword", data),

  // Generate OTP
  generateOtp: (data) =>
      api.post("/users/generateOTP", data),

  // Reset password
  resetPassword: (data) =>
      api.post("/users/resetPassword", data),

  // Get all users
  getUsers: (params) =>
      api.get("/users/getusers", { params }),

  // Get user by email
  getUserByMail: (mail) =>
      api.get(`/users/${encodeURIComponent(mail)}`),

  // Get users by skill
  getUsersBySkill: (skill, params) =>
      api.get(
          `/users/getUsersBySkill/${encodeURIComponent(skill)}`,
          { params }
      ),
};


// ==================== JOB APIs ====================

export const jobApi = {
  // Add job
  add: (data) =>
      api.post("/job/addjob", data),

  // Get all jobs
  getAll: (params) =>
      api.get("/job/getjobs", { params }),

  // Update job
  update: (jobId, data) =>
      api.put(
          `/job/updatejob/${encodeURIComponent(jobId)}`,
          data
      ),

  // PATCH update job
  patchUpdate: (jobId, data) =>
      api.patch(
          `/job/patchUpdateJob/${encodeURIComponent(jobId)}`,
          data
      ),

  // Delete job
  remove: (jobId, data) =>
      api.delete(
          `/job/deletejob/${encodeURIComponent(jobId)}`,
          { data }
      ),

  // Search jobs
  search: (params) =>
      api.get("/job/searchjob", { params }),

  // Get active jobs
  active: (params) =>
      api.get("/job/getallactivejobs", { params }),

  // Get latest jobs
  latest: (params) =>
      api.get("/job/latestjobs", { params }),
};


// ==================== APPLICATION APIs ====================

export const applicationApi = {
  // Apply for job
  apply: (data) =>
      api.post("/application/applyjob", data),

  // Applications by user
  byUser: (userId) =>
      api.get(
          `/application/getappliedjobsbyuserid/${encodeURIComponent(userId)}`
      ),

  // Applicants by job
  byJob: (jobId) =>
      api.get(
          `/application/getapplicantsbyjodid/${encodeURIComponent(jobId)}`
      ),

  // Update application status
  updateStatus: (applicationId, newStatus, data) =>
      api.post(
          `/application/updateapplicationstatus/${encodeURIComponent(applicationId)}`,
          data,
          {
            params: {
              newStatus,
            },
          }
      ),

  // Get application by ID
  byId: (applicationId) =>
      api.get(
          `/application/getapplicationbyapplicationid/${encodeURIComponent(applicationId)}`
      ),

  // Delete application
  remove: (applicationId) =>
      api.delete(
          `/application/deleteapplicationbyapplicationid/${encodeURIComponent(applicationId)}`
      ),
};


// ==================== AI APIs ====================

export const aiApi = {
  // Ask AI
  ask: (question) =>
      api.post(
          `/ai/ollamaChat/${encodeURIComponent(question)}`
      ),
};


// Export axios instance

 export default api;