import axios from 'axios';
import { ExtensionRecord, GeneratorResponse } from './types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000',
  headers: { 'Content-Type': 'application/json' },
});

export async function generateExtension(prompt: string, template?: string) {
  const response = await api.post<GeneratorResponse>('/api/extensions', { prompt, template });
  return response.data;
}

export async function fetchExtensions(query?: string) {
  const response = await api.get<ExtensionRecord[]>('/api/extensions', { params: { q: query } });
  return response.data;
}

export async function fetchExtensionById(id: string) {
  const response = await api.get<ExtensionRecord>(`/api/extensions/${id}`);
  return response.data;
}

export async function rebuildExtension(id: string) {
  const response = await api.post<{ id: string; status: string }>(`/api/extensions/${id}/rebuild`);
  return response.data;
}

export async function deleteExtension(id: string) {
  const response = await api.delete('/api/extensions/' + id);
  return response.data;
}
