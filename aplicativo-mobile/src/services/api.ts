import { Platform } from 'react-native';

const FALLBACK_URL =
  Platform.OS === 'web'
    ? 'http://localhost:8080/api'
    : 'https://COLE_AQUI_SUA_URL_DO_TUNEL/api';

const BASE_URL = (
  process.env.EXPO_PUBLIC_API_URL?.trim() || FALLBACK_URL
).replace(/\/+$/, '');

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
}

export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body } = options;
  const rota = path.startsWith('/') ? path : `/${path}`;

  const response = await fetch(`${BASE_URL}${rota}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      'ngrok-skip-browser-warning': 'true',
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const text = await response.text();
  let data: unknown = null;

  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!response.ok) {
    const mensagemBackend =
      typeof data === 'object' &&
      data !== null &&
      'message' in data &&
      typeof (data as { message?: unknown }).message === 'string'
        ? (data as { message: string }).message
        : typeof data === 'string' && data.trim()
          ? data
          : `Erro na requisição (${response.status}).`;

    throw new Error(mensagemBackend);
  }

  return data as T;
}