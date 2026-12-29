export function formatResponse(statusCode: number, body: Record<string, any>, headers: Record<string, any> = {}) {
  return {
    statusCode,
    body: JSON.stringify(body),
    headers: {
      'Content-Type': 'Application/json',
      ...headers,
    }
  }
}
