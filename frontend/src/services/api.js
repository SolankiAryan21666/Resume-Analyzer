import axios from "axios";

// Shared Axios instance for all API requests
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

// Automatically attach JWT token to every authenticated request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// Handle authentication errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const clearStorage = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("resumeId");
      };

      clearStorage();

      window.location.replace("/login");
    }

    return Promise.reject(error);
  },
);

export const uploadResume = (formData) => {
  return api.post("/resume/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const saveJobDescription = ({ resumeId, jobDescription }) => {
  return api.post(`/resume/${resumeId}/job-description`, {
    jobDescription,
  });
};

export const analyzeResume = (resumeId) => {
  return api.post(`/resume/${resumeId}/analyze`);
};

// Fetch completed resume analysis
export const getResumeAnalysis = (resumeId) => {
  return api.get(`/resume/${resumeId}/analysis`);
};

export default api;
