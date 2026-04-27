// src/api/client.ts
import axios from 'axios';

// TODO: Replace with real backend URL before connecting backend
const BASE_URL = 'https://placeholder.api.resurge.org.in';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});
