import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const getClients = () => axios.get(`${API_URL}/clients`);
export const getTasks = (clientId) => axios.get(`${API_URL}/tasks${clientId ? `?clientId=${clientId}` : ''}`);
export const createTask = (taskData) => axios.post(`${API_URL}/tasks`, taskData);
export const updateTask = (id, updateData) => axios.put(`${API_URL}/tasks/${id}`, updateData);
