const DEFAULT_API_BASE_URL = "http://localhost:8000"

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL
).replace(/\/$/, "")

export function apiUrl(path) {
  return `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`
}

export async function fetchWithTimeout(url, options = {}, timeoutMs = 5000) {
  const controller = new AbortController()
  const abort = () => controller.abort()

  if (options.signal) {
    if (options.signal.aborted) {
      controller.abort()
    } else {
      options.signal.addEventListener("abort", abort, { once: true })
    }
  }

  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs)

  try {
    return await fetch(url, {
      ...options,
      signal: controller.signal,
    })
  } finally {
    window.clearTimeout(timeoutId)
    options.signal?.removeEventListener("abort", abort)
  }
}

export async function readError(response, fallbackMessage) {
  try {
    const data = await response.json()
    return data?.error || fallbackMessage
  } catch {
    return fallbackMessage
  }
}
