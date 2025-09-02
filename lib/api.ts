// API utility functions and constants
export const API_BASE_URL = "http://localhost:3000/produtos"

export class ApiError extends Error {
  constructor(
    message: string,
    public status?: number,
  ) {
    super(message)
    this.name = "ApiError"
  }
}

export async function handleApiResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorMessage = `Erro ${response.status}: ${response.statusText}`
    throw new ApiError(errorMessage, response.status)
  }

  try {
    return await response.json()
  } catch (error) {
    throw new ApiError("Erro ao processar resposta da API")
  }
}

// Generic fetch wrapper with error handling
export async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = endpoint.startsWith("http") ? endpoint : `${API_BASE_URL}${endpoint}`

  const defaultOptions: RequestInit = {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  }

  const response = await fetch(url, { ...defaultOptions, ...options })
  return handleApiResponse<T>(response)
}
