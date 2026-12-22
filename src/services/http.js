/**
 * Error with a `kind` so the UI can show a helpful message:
 *  - "network"    the request never reached the server (offline, DNS, CORS...)
 *  - "rate-limit" HTTP 429
 *  - "api"        the server answered with an error status
 *  - "malformed"  the server answered, but the body is not what we expect
 */
export class ApiError extends Error {
  constructor(kind, message, status) {
    super(message)
    this.name = 'ApiError'
    this.kind = kind
    this.status = status
  }
}

export function isAbortError(error) {
  return error?.name === 'AbortError'
}

/** Fetches JSON and checks the HTTP status *before* parsing the body. */
export async function fetchJson(url, { signal } = {}) {
  let response

  try {
    response = await fetch(url, { signal })
  } catch (error) {
    if (isAbortError(error)) throw error
    throw new ApiError('network', 'Could not reach the weather service.')
  }

  if (!response.ok) {
    let reason = ''
    try {
      const body = await response.json()
      reason = typeof body?.reason === 'string' ? body.reason : ''
    } catch {
      // The error body is optional; ignore parsing problems.
    }

    if (response.status === 429) {
      throw new ApiError('rate-limit', 'Too many requests.', 429)
    }
    throw new ApiError(
      'api',
      reason || `The service responded with status ${response.status}.`,
      response.status,
    )
  }

  try {
    return await response.json()
  } catch (error) {
    if (isAbortError(error)) throw error
    throw new ApiError('malformed', 'The service returned an unreadable response.')
  }
}

/** Turns any error into a title and message that are safe to show to users. */
export function describeError(error) {
  switch (error?.kind) {
    case 'network':
      return {
        title: "Can't reach Open-Meteo",
        message: 'Check your internet connection and try again.',
      }
    case 'rate-limit':
      return {
        title: 'Too many requests',
        message: 'The weather service is limiting requests right now. Wait a moment and retry.',
      }
    case 'api':
      return {
        title: 'The weather service had a problem',
        message: error.message || 'Something went wrong on the service side. Please retry.',
      }
    case 'malformed':
      return {
        title: 'Unexpected response',
        message: 'The service returned data in a format SkyCast cannot read. Please retry.',
      }
    default:
      return {
        title: 'Something went wrong',
        message: 'An unexpected error occurred. Please retry.',
      }
  }
}
