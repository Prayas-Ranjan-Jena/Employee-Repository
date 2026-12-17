import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Response interceptor for consistent error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.status === 409
        ? 'An employee with this email already exists.'
        : error.response?.status === 404
        ? 'Employee not found.'
        : error.response?.status === 400
        ? 'Invalid data provided. Please check the form.'
        : error.message === 'Network Error'
        ? 'Cannot connect to the server. Make sure the backend is running.'
        : 'An unexpected error occurred. Please try again.';
    return Promise.reject({ ...error, friendlyMessage: message });
  }
);

export const employeeApi = {
  /** GET /api/people - Fetch all employees */
  getAll: () => apiClient.get('/people'),

  /** GET /api/people/:id - Fetch single employee */
  getById: (id) => apiClient.get(`/people/${id}`),

  /** POST /api/people - Create employee */
  create: (data) => apiClient.post('/people', data),

  /** PUT /api/people/:id - Update employee */
  update: (id, data) => apiClient.put(`/people/${id}`, data),

  /** DELETE /api/people/:id - Delete employee */
  remove: (id) => apiClient.delete(`/people/${id}`),
};

export default employeeApi;
