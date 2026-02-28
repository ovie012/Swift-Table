/**
 * Generic API client with typed responses.
 * Encapsulates fetch logic, error handling, and base URL resolution.
 */

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

interface ApiResponse<T> {
  data: T;
  ok: boolean;
  status: number;
}

async function request<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  const url = `${BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const data = (await response.json()) as T;
    return { data, ok: true, status: response.status };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown API error";
    throw new Error(message);
  }
}

export const apiClient = {
  get: <T>(endpoint: string) => request<T>(endpoint),
  post: <T>(endpoint: string, body: unknown) =>
    request<T>(endpoint, {
      method: "POST",
      body: JSON.stringify(body),
    }),
};
