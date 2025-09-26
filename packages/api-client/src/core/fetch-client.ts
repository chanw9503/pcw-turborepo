/* eslint-disable @typescript-eslint/no-explicit-any */
// shared/api/fetchClient.ts
import { HttpClient } from './types';

export class FetchHttpClient implements HttpClient {
  public async patch<T>(url: string, data?: unknown, config?: unknown): Promise<T> {
    const headers = {
      'Content-Type': 'application/json',
      ...(config && (config as any).headers),
    };
    const response = await fetch(url, {
      method: 'PATCH',
      body: JSON.stringify(data),
      headers,
      ...(config && typeof config === 'object' ? { ...config } : {}),
    });
    return response.json();
  }
  public async get<T>(url: string): Promise<T> {
    const response = await fetch(url);
    return response.json();
  }

  public async post<T>(url: string, data?: unknown): Promise<T> {
    const response = await fetch(url, {
      method: 'POST',
      body: JSON.stringify(data),
      headers: { 'Content-Type': 'application/json' },
    });
    return response.json();
  }

  public async put<T>(url: string, data?: unknown): Promise<T> {
    const response = await fetch(url, {
      method: 'PUT',
      body: JSON.stringify(data),
      headers: { 'Content-Type': 'application/json' },
    });
    return response.json();
  }

  public async delete<T>(url: string): Promise<T> {
    const response = await fetch(url, { method: 'DELETE' });
    return response.json();
  }
}
