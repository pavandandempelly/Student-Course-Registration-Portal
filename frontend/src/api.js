import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api'
});

export const studentApi = {
  getAll: () => api.get('/students'),
  create: data => api.post('/students', data),
  update: (id, data) => api.put(`/students/${id}`, data),
  delete: id => api.delete(`/students/${id}`)
};

export const courseApi = {
  getAll: () => api.get('/courses'),
  create: data => api.post('/courses', data),
  update: (id, data) => api.put(`/courses/${id}`, data),
  delete: id => api.delete(`/courses/${id}`)
};

export const registrationApi = {
  getAll: () => api.get('/registrations'),
  register: data => api.post('/registrations', data),
  cancel: id => api.delete(`/registrations/${id}`)
};
